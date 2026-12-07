import os

from azure.identity import ManagedIdentityCredential, get_bearer_token_provider
from openai import OpenAI


def main() -> None:
    base_url = os.environ["AZURE_OPENAI_BASE_URL"]
    deployment = os.environ["AZURE_OPENAI_DEPLOYMENT"]
    client_id = os.environ.get("MANAGED_IDENTITY_CLIENT_ID")

    with ManagedIdentityCredential(client_id=client_id) as credential:
        token_provider = get_bearer_token_provider(
            credential, "https://ai.azure.com/.default"
        )
        with OpenAI(base_url=base_url, api_key=token_provider) as client:
            response = client.chat.completions.create(
                model=deployment,
                messages=[
                    {
                        "role": "user",
                        "content": "Explain Microsoft Entra ID in one sentence.",
                    }
                ],
            )
            text = response.choices[0].message.content
            if not text:
                raise RuntimeError("The model returned no text.")
            print(text)


if __name__ == "__main__":
    main()
