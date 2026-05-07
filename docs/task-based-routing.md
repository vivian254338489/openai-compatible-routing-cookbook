# Task-Based Routing

Task-based routing sends each request to a model profile that matches the work instead of sending every prompt to the most expensive or most familiar model.

## Routing Dimensions

Use dimensions your application can observe before the request is sent:

- Task type: classification, extraction, drafting, coding, reasoning, summarization.
- Latency sensitivity: interactive chat, background job, batch workflow.
- Context length: short instruction, long document, multi-file bundle.
- Output risk: user-visible answer, internal draft, automated action.
- Tool needs: function calling, structured output, web search, embeddings.
- Cost ceiling: per request, per tenant, per workflow, or per day.

## Minimal Policy

Start with a plain object or config file. Keep the first version explicit and boring:

```json
{
  "classify": { "model": "provider/model-fast", "maxLatencyMs": 2500 },
  "draft": { "model": "provider/model-smart", "maxLatencyMs": 8000 },
  "code": { "model": "provider/model-code", "maxLatencyMs": 10000 },
  "summarize_long": { "model": "provider/model-long-context", "maxLatencyMs": 15000 }
}
```

## Example Decision Function

```js
export function routeTask(task) {
  if (task.type === "code") return "code";
  if (task.inputTokens > 24000) return "summarize_long";
  if (task.type === "classification") return "classify";
  return "draft";
}
```

## Production Notes

- Keep routing decisions observable with request IDs, task labels, provider name, model name, latency, and fallback status.
- Do not log API keys, full prompts, user documents, or provider auth headers.
- Use per-task budgets so a runaway batch job cannot consume the same budget as live user traffic.
- Version your routing policy so model changes can be rolled back quickly.
