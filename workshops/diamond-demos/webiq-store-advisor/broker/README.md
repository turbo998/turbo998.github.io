# Web IQ Store Advisor — Live Broker (`ca-webiq-demo-broker`)

Pure Python 3.12 stdlib HTTP broker for live **Microsoft Web IQ (`web_search_preview`) + Azure AI Foundry Responses API** grounding, designed for customer-facing time-boxed evaluations with strict cost governance.

## Guardrails

- **Keyless Entra ID RBAC**: Authenticates to Azure AI Foundry (`sunmi-us-eastus2`, `sunmi-foundry-eu`) and Azure Storage Blob via Azure Container Apps System-Assigned Managed Identity (`disableLocalAuth: true`). Zero API keys or secrets in source control.
- **Passcode Gate (`X-Access-Code`)**: Rejects unauthorized requests with HTTP `401`; frontend falls back to static sealed snapshots.
- **Scheduled Live Window**: Restricted by `LIVE_WINDOW_START_ISO` and `LIVE_WINDOW_END_ISO` (BJT). Outside the window, public requests receive HTTP `403` (`window_closed`). Admin smoke tests use `X-Admin-Key` (still billed to the spend ledger).
- **Hard Budget Cap (`<= $50 USD` total)**:
  - Broker hard stop at `$45.00 USD` (`BUDGET_HARD_CAP_USD`) and `600` live calls (`MAX_LIVE_CALLS`), reserving `$5.00` buffer for Container Apps compute and billing variance.
  - Persistent spend ledger stored via Azure ARM Resource Tags (`LEDGER_ARM_RESOURCE_ID` with Managed Identity `Tag Contributor`, compatible with MCAPS storage network policies) or Azure Storage Blob (`LEDGER_STORAGE_ACCOUNT`), surviving container restarts and scale-to-zero.
  - 30-minute response cache (`$0` on cache hits), per-IP rate limiting (`10/hr`, `30/day`), `max_output_tokens <= 3500`, and `<= 2` web search calls per scan.

## Endpoints

- `GET /api/health` — Service health, scheduled window, and remaining budget summary.
- `GET /api/budget` — Window and persistent budget ledger summary.
- `POST /api/analyze-surroundings` — Live Web IQ + Foundry store surroundings analysis (requires `X-Access-Code` or `X-Admin-Key`).
- `POST /api/warmup` — TLS keep-alive + Entra token warmup (requires `X-Access-Code` or `X-Admin-Key`).
