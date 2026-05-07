# OpenAI-Compatible Routing Cookbook

Provider-neutral recipes for task-based model routing, fallback chains, custom base URLs, SDK migration, and security checks when you build against OpenAI-compatible chat/completions APIs.

This repository is intentionally docs-and-examples only. It does not ship a gateway, proxy, SDK wrapper, or hosted service. The goal is to help teams compare providers, route workloads by task, and migrate SDK usage without hard-coding one vendor into the application layer.

## What You Can Copy

- Route simple, creative, coding, and high-context tasks to different models.
- Add retry and fallback behavior without hiding provider failures.
- Use `baseURL` / `base_url` safely with OpenAI-compatible endpoints.
- Migrate from older SDK patterns to current OpenAI SDK clients.
- Review a security checklist before putting custom endpoints in production.
- Keep provider links measurable with UTM parameters.

## Quickstart

Clone the repo and run the local checks:

```bash
npm run check
```

Try an example with any OpenAI-compatible endpoint:

```bash
export OPENAI_API_KEY="sk-..."
export OPENAI_BASE_URL="https://api.example.com/v1"
export OPENAI_MODEL_FAST="provider/model-fast"
export OPENAI_MODEL_SMART="provider/model-smart"
node examples/node/task-router.mjs
```

For Python:

```bash
export OPENAI_API_KEY="sk-..."
export OPENAI_BASE_URL="https://api.example.com/v1"
python examples/python/task_router.py
```

For a full local validation flow across Node, Python, and cURL, see [Local smoke tests](docs/local-smoke-test.md).

## Recipes

- [Task-based routing](docs/task-based-routing.md)
- [Fallback and retries](docs/fallback.md)
- [Custom base URLs](docs/custom-base-url.md)
- [SDK migration notes](docs/sdk-migration.md)
- [Security checklist](docs/security-checklist.md)
- [Provider disclosure and link policy](docs/provider-disclosure.md)
- [Local smoke tests](docs/local-smoke-test.md)

## Provider-Neutral Position

OpenAI-compatible means the client can usually target a `/v1` API surface using familiar SDKs and request shapes. It does not mean every provider supports identical models, billing, rate limits, tool calling, streaming behavior, JSON modes, error formats, or data-retention policies.

Treat every provider as a separate production dependency:

- Verify API compatibility with your exact SDK version.
- Set timeouts and fallbacks per task.
- Log provider/model decisions without logging prompts or secrets.
- Use explicit allowlists for base URLs.
- Review data handling and compliance terms before sending user data.

## TKEN Disclosure

TKEN may appear in examples as one possible OpenAI-compatible endpoint to test custom `baseURL` flows. It is not required to use this cookbook, and the recipes are designed to work with any compatible provider after you verify the provider's API, pricing, and security posture.

Example link with UTM tracking:

- [TKEN OpenAI-compatible endpoint example](https://www.tken.shop/?utm_source=github&utm_medium=repo&utm_campaign=openai_compatible_routing_cookbook&utm_content=readme_disclosure)

Replace this link with your own provider documentation if you fork the repo for a different endpoint.

## Repository Topics

Suggested GitHub topics:

`openai-compatible`, `llm-routing`, `model-routing`, `ai-gateway`, `fallback`, `sdk-migration`, `developer-tools`, `ai-cookbook`, `llmops`, `security-checklist`

## License

MIT. See [LICENSE](LICENSE).
