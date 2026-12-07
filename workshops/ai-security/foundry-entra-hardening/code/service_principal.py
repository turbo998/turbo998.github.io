import os

from azure.identity import ClientSecretCredential, get_bearer_token_provider
from openai import OpenAI


def main() -> None:
    base_url = os.environ["AZURE_OPENAI_BASE_URL"]
    deployment = os.environ["AZURE_OPENAI_DEPLOYMENT"]

    with ClientSecretCredential(
        tenant_id=os.environ["AZURE_TENANT_ID"],
        client_id=os.environ["AZURE_CLIENT_ID"],
        client_secret=os.environ["AZURE_CLIENT_SECRET"],
    ) as credential:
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
