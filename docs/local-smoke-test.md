# Local Smoke Test Guide

This guide gives a repeatable local check for the Node, Python, and cURL examples.

## Safety First

- Use your own key through environment variables only.
- Do not commit `.env` files or keys.
- Keep `OPENAI_BASE_URL` pointed at the `/v1` root of your provider.
- Use model names from your provider account, not placeholders from this repo.

## 1) Prepare Environment Variables

Use `.env.example` as a reference:

```bash
export OPENAI_API_KEY="sk-..."
export OPENAI_BASE_URL="https://api.example.com/v1"
export OPENAI_MODEL_FAST="provider/model-fast"
export OPENAI_MODEL_SMART="provider/model-smart"
export OPENAI_MODEL_CODE="provider/model-code"
export OPENAI_MODEL_LONG_CONTEXT="provider/model-long-context"
```

## 2) Run Node Example

```bash
node examples/node/task-router.mjs classification 1000
```

Expected result: JSON output with `route`, `model`, and `content`.

## 3) Run Python Example

```bash
python examples/python/task_router.py
```

Expected result: printed dictionary with `route`, `model`, and `content`.

## 4) Run cURL Example

```bash
sh examples/curl/chat-completion.sh
```

Expected result: JSON response with `choices` from `/chat/completions`.

## Safe Failure Modes To Verify

These checks help confirm your integration fails in a clear way when provider features or settings do not match.

- Bad key:
```bash
OPENAI_API_KEY="bad-key" node examples/node/task-router.mjs
```
Expected: auth error (often HTTP 401).

- Wrong model name:
```bash
OPENAI_MODEL_SMART="provider/does-not-exist" sh examples/curl/chat-completion.sh
```
Expected: model-not-found style error (often HTTP 404 or 400).

- Wrong base URL:
```bash
OPENAI_BASE_URL="https://api.example.com" python examples/python/task_router.py
```
Expected: endpoint/path error because `/v1` is missing.

If your provider does not support one of the requested features, do not hide the failure. Log the provider, model, route, and status code, then route to a fallback profile from `docs/fallback.md`.
