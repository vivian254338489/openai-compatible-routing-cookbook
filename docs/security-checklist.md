# Security Checklist

Use this checklist before sending production traffic to any OpenAI-compatible endpoint.

## Secrets

- Store API keys in a secret manager, not source code.
- Use separate keys per environment and provider.
- Rotate keys after incidents, employee offboarding, or accidental exposure.
- Do not send keys to browsers, mobile apps, logs, analytics tools, or error trackers.

## Endpoint Control

- Allowlist production base URLs.
- Require HTTPS.
- Block user-supplied base URLs unless you are building a deliberately sandboxed developer tool.
- Keep provider metadata in configuration, not prompt text.

## Data Handling

- Review provider retention, training, subprocessors, and region terms.
- Avoid sending regulated or high-risk data until legal and security reviews are complete.
- Minimize prompts and strip unnecessary personal data.
- Redact prompts from logs by default.

## Reliability And Abuse

- Set request timeouts, retry caps, and per-tenant budgets.
- Monitor fallback rates by task and provider.
- Add prompt-injection protections before automated actions.
- Keep human review for irreversible or high-impact actions.

## Release Gate

Before production launch, verify:

- SDK version is pinned.
- Base URL is allowlisted.
- Secret scan passes.
- At least one fallback or graceful failure path exists.
- Logs contain route/provider metadata but no secrets or prompt bodies.
