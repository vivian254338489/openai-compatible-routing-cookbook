# Fallback And Retries

Fallback is useful when a provider or model fails, but it should not hide systemic errors. A good fallback chain is task-specific, bounded, and visible in logs.

## Recommended Rules

- Retry transient failures with exponential backoff and jitter.
- Do not retry client errors such as invalid authentication, disallowed model names, malformed JSON, or policy rejections.
- Use a different model or provider only after the first profile fails.
- Cap total elapsed time for the user workflow.
- Return partial or degraded output only when the product experience can explain it.

## Fallback Chain Shape

```json
{
  "draft": [
    { "provider": "primary", "model": "provider/model-smart" },
    { "provider": "secondary", "model": "provider/model-balanced" }
  ],
  "classify": [
    { "provider": "primary", "model": "provider/model-fast" },
    { "provider": "secondary", "model": "provider/model-small" }
  ]
}
```

## What To Log

Log enough to debug reliability without storing sensitive content:

- Request ID.
- Task route.
- Provider and model attempted.
- HTTP status and normalized error class.
- Latency and token counts if available.
- Whether fallback was used.

Avoid logging prompts, documents, API keys, cookies, authorization headers, or raw provider responses that may contain user content.
