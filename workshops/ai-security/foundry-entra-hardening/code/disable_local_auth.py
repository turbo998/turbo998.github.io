#!/usr/bin/env python3
import argparse
import json
import re
import subprocess
import sys
import time
from dataclasses import dataclass
from urllib.parse import quote, urlsplit
from uuid import UUID

ARM_ENDPOINT = "https://management.azure.com"
API_VERSION = "2024-10-01"
ACCOUNT_TYPE = "Microsoft.CognitiveServices/accounts"
TARGET_KINDS = {"aiservices", "openai"}
VERIFY_ATTEMPTS = 30
VERIFY_INTERVAL_SECONDS = 10
ACCOUNT_ID = re.compile(
    r"/subscriptions/([^/]+)/resourceGroups/([^/]+)/providers/"
    r"Microsoft\.CognitiveServices/accounts/([^/]+)",
    re.IGNORECASE,
)


class AzureError(RuntimeError):
    pass


@dataclass(frozen=True)
class Account:
    subscription: str
    resource_id: str
    kind: str
    disabled: bool | None
    state: str | None

    @property
    def url(self) -> str:
        return (
            f"{ARM_ENDPOINT}{quote(self.resource_id, safe='/')}"
            f"?api-version={API_VERSION}"
        )


def run_az(arguments: list[str], context: str) -> str:
    try:
        result = subprocess.run(
            ["az", *arguments],
            capture_output=True, text=True, timeout=120, check=False,
        )
    except FileNotFoundError as exc:
        raise AzureError("Azure CLI is missing. Install it and run az login.") from exc
    except subprocess.TimeoutExpired as exc:
        raise AzureError(f"Azure CLI timed out: {context}") from exc
    if result.returncode:
        raise AzureError(
            f"{context}: {result.stderr.strip() or result.stdout.strip()}"
            f" (az exit {result.returncode})"
        )
    if result.stderr.strip():
        print(f"Azure CLI ({context}): {result.stderr.strip()}", file=sys.stderr)
    return result.stdout


def az_rest(
    method: str, url: str, subscription: str, body: dict[str, object] | None = None
) -> str:
    arguments = [
        "rest", "--method", method, "--url", url,
        "--subscription", subscription, "--only-show-errors",
        "--output", "none" if method == "patch" else "json",
    ]
    if body is not None:
        arguments.extend(["--body", json.dumps(body)])
    return run_az(arguments, f"{method.upper()} {url}")


def load_json(output: str, context: str) -> object:
    try:
        return json.loads(output)
    except json.JSONDecodeError as exc:
        raise AzureError(f"Azure CLI returned invalid JSON for {context}") from exc


def get_json(url: str, subscription: str) -> dict[str, object]:
    value = load_json(az_rest("get", url, subscription), url)
    if not isinstance(value, dict):
        raise AzureError(f"Expected a JSON object for {url}")
    return value


def discover_subscriptions(tenant: str) -> list[str]:
    context = f"listing subscriptions for tenant {tenant}"
    values = load_json(
        run_az(["account", "list", "--all", "--refresh", "--output", "json"], context),
        context,
    )
    if not isinstance(values, list):
        raise AzureError("Expected a JSON array from az account list.")

    subscriptions: list[str] = []
    seen: set[str] = set()
    skipped = 0
    for value in values:
        if not isinstance(value, dict) or not isinstance(value.get("tenantId"), str):
            raise AzureError("Subscription listing contains an invalid tenant ID.")
        if value["tenantId"].casefold() != tenant.casefold():
            continue
        identifier, state = value.get("id"), value.get("state")
        if not isinstance(identifier, str):
            raise AzureError("Subscription listing contains a missing subscription ID.")
        try:
            subscription = guid(identifier)
        except argparse.ArgumentTypeError as exc:
            raise AzureError(f"Invalid subscription GUID in listing: {identifier!r}") from exc
        if value.get("environmentName") != "AzureCloud":
            raise AzureError(
                f"Subscription {subscription} is not in AzureCloud; "
                "this script supports Azure public cloud only."
            )
        if not isinstance(state, str) or state not in {
            "Enabled", "Warned", "PastDue", "Disabled", "Deleted",
        }:
            raise AzureError(f"Unknown subscription state {state!r}: {subscription}")
        if subscription in seen:
            continue
        seen.add(subscription)
        if state in {"Disabled", "Deleted"}:
            skipped += 1
            print(f"SKIPPED_SUBSCRIPTION id={subscription} state={state}")
            continue
        subscriptions.append(subscription)
        print(f"SUBSCRIPTION id={subscription} state={state}")

    if not subscriptions:
        raise AzureError(
            f"No available subscriptions visible in tenant {tenant}. "
            f"Run az login --tenant {tenant} and check subscription-level RBAC."
        )
    print(
        f"TENANT tenant={tenant} subscriptions={len(subscriptions)} "
        f"skipped_unavailable={skipped}"
    )
    print(
        "WARNING: Only subscriptions and resources visible to the signed-in identity "
        "are covered. Verify tenant-wide subscription-level RBAC before applying.",
        file=sys.stderr,
    )
    return subscriptions


def parse_account(
    value: dict[str, object], subscription: str, resource_group: str | None = None
) -> Account | None:
    resource_type = value.get("type")
    kind = value.get("kind")
    if (
        not isinstance(resource_type, str)
        or resource_type.casefold() != ACCOUNT_TYPE.casefold()
    ):
        raise AzureError(f"Unexpected resource type in account response: {resource_type!r}")
    if not isinstance(kind, str):
        raise AzureError("Account response has no valid kind.")
    if kind.casefold() not in TARGET_KINDS:
        return None

    resource_id = value.get("id")
    if not isinstance(resource_id, str):
        raise AzureError("Account response has no resource ID.")
    match = ACCOUNT_ID.fullmatch(resource_id)
    if not match or match[1].casefold() != subscription.casefold():
        raise AzureError(f"Account ID is outside the requested subscription: {resource_id!r}")
    if resource_group and match[2].casefold() != resource_group.casefold():
        raise AzureError(f"Account ID is outside the requested resource group: {resource_id}")

    properties = value.get("properties")
    if not isinstance(properties, dict):
        raise AzureError(f"Missing account properties: {resource_id}")
    disabled = properties.get("disableLocalAuth")
    state = properties.get("provisioningState")
    if disabled is not None and not isinstance(disabled, bool):
        raise AzureError(f"Invalid disableLocalAuth value: {resource_id}")
    if state is not None and not isinstance(state, str):
        raise AzureError(f"Invalid provisioningState value: {resource_id}")
    return Account(subscription, resource_id, kind, disabled, state)


def discover(subscription: str, resource_group: str | None) -> list[Account]:
    path = f"/subscriptions/{subscription}"
    if resource_group:
        path += f"/resourceGroups/{quote(resource_group, safe='')}"
    path += f"/providers/{ACCOUNT_TYPE}"
    url = f"{ARM_ENDPOINT}{path}?api-version={API_VERSION}"
    visited: set[str] = set()
    accounts: dict[str, Account] = {}
    while url:
        parsed = urlsplit(url)
        if (
            parsed.scheme != "https"
            or parsed.netloc.casefold() != "management.azure.com"
            or parsed.path.casefold() != path.casefold()
            or parsed.fragment
            or url in visited
        ):
            raise AzureError(f"Invalid, out-of-scope, or repeated pagination URL: {url}")
        visited.add(url)
        page = get_json(url, subscription)
        items = page.get("value")
        if not isinstance(items, list):
            raise AzureError(f"Account listing has no value array: {url}")
        for item in items:
            if not isinstance(item, dict):
                raise AzureError(f"Invalid account entry: {url}")
            account = parse_account(item, subscription, resource_group)
            if account is not None:
                accounts[account.resource_id.casefold()] = account
        next_link = page.get("nextLink")
        if next_link is not None and not isinstance(next_link, str):
            raise AzureError(f"Invalid nextLink: {url}")
        url = next_link or ""
    return list(accounts.values())


def read_account(account: Account) -> Account:
    current = parse_account(
        get_json(account.url, account.subscription), account.subscription
    )
    if current is None or current.resource_id.casefold() != account.resource_id.casefold():
        raise AzureError(f"Account identity or kind changed; refusing update: {account.resource_id}")
    return current


def verify_disabled(account: Account) -> None:
    for attempt in range(VERIFY_ATTEMPTS):
        current = read_account(account)
        if current.state in {"Failed", "Canceled", "Cancelled", "Deleting", "Deleted"}:
            raise AzureError(
                f"Account provisioning state is {current.state}: {account.resource_id}"
            )
        if current.disabled is True and current.state == "Succeeded":
            return
        if attempt + 1 < VERIFY_ATTEMPTS:
            time.sleep(VERIFY_INTERVAL_SECONDS)
    raise AzureError(
        "Read-back did not reach disableLocalAuth=true and provisioningState=Succeeded: "
        f"{account.resource_id}. Inspect the account before retrying; no rollback was attempted."
    )


def guid(value: str) -> str:
    try:
        return str(UUID(value))
    except ValueError as exc:
        raise argparse.ArgumentTypeError("Use a GUID, not a display name.") from exc


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description=(
            "Disable local key auth for Foundry (AIServices) and Azure OpenAI accounts. "
            "Azure public cloud only. Default: read-only preview."
        )
    )
    scope = parser.add_mutually_exclusive_group(required=True)
    scope.add_argument(
        "--tenant", type=guid,
        help="Discover all available subscriptions visible in this tenant GUID.",
    )
    scope.add_argument(
        "--subscription", type=guid, action="append",
        help="Target subscription GUID; repeat for multiple subscriptions.",
    )
    parser.add_argument(
        "--resource-group",
        help="With --subscription only: limit each subscription to this resource group.",
    )
    parser.add_argument(
        "--apply", action="store_true",
        help="Explicitly confirm writes. Migrate and test every caller before using this flag.",
    )
    args = parser.parse_args(argv)
    if args.resource_group is not None and (
        not args.resource_group.strip() or "/" in args.resource_group
    ):
        parser.error("--resource-group must be a nonempty resource group name.")
    if args.tenant and args.resource_group is not None:
        parser.error("--resource-group is only supported with --subscription.")

    accounts: list[Account] = []
    try:
        subscriptions = (
            discover_subscriptions(args.tenant)
            if args.tenant else list(dict.fromkeys(args.subscription))
        )
        for subscription in subscriptions:
            accounts.extend(discover(subscription, args.resource_group))
    except AzureError as exc:
        print(f"INVENTORY_FAILED: {exc}\nNo changes were made.", file=sys.stderr)
        return 1

    for account in accounts:
        action = "ALREADY_DISABLED" if account.disabled is True else "WOULD_DISABLE"
        flag = "unset" if account.disabled is None else str(account.disabled).lower()
        print(f"{action} kind={account.kind} disableLocalAuth={flag} {account.resource_id}")
    pending = sum(account.disabled is not True for account in accounts)
    print(f"INVENTORY total={len(accounts)} pending={pending} already_disabled={len(accounts) - pending}")
    if not accounts:
        print("No AIServices/OpenAI accounts found in the requested scope.")
    if not args.apply:
        print("PREVIEW ONLY. No changes made. Add --apply only after validating all callers.")
        return 0

    changed = skipped = failed = 0
    for account in accounts:
        try:
            current = read_account(account)
            if current.disabled is True:
                if current.state != "Succeeded":
                    verify_disabled(account)
                skipped += 1
                print(f"SKIPPED_ALREADY_DISABLED {account.resource_id}")
                continue
            az_rest(
                "patch", account.url, account.subscription,
                {"properties": {"disableLocalAuth": True}},
            )
            verify_disabled(account)
            changed += 1
            print(f"DISABLED_CONTROL_PLANE {account.resource_id}")
        except AzureError as exc:
            failed += 1
            print(f"FAILED {account.resource_id}: {exc}", file=sys.stderr)

    print(f"SUMMARY changed={changed} already_disabled={skipped} failed={failed}")
    print(
        "Control-plane result only. Gateways can lag by minutes to hours. "
        "Verify old-key rejection and successful Entra inference separately."
    )
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
