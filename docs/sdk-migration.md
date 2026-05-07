# SDK Migration Notes

OpenAI-compatible providers often document examples with a specific OpenAI SDK generation. Before migrating an application, test both the client initialization and the response shape.

## Migration Checklist

- Replace global configuration with an explicit client object.
- Move endpoint configuration to `baseURL` in Node or `base_url` in Python.
- Read content from `response.choices[0].message.content` for chat completions style responses.
- Keep environment variable names provider-neutral when possible.
- Add integration tests for streaming and non-streaming calls.
- Normalize provider errors at your application boundary.

## Node Pattern

```js
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL
});
```

## Python Pattern

```python
client = OpenAI(
    api_key=os.environ["OPENAI_API_KEY"],
    base_url=os.environ["OPENAI_BASE_URL"],
)
```

## Compatibility Warning

An endpoint may accept `chat.completions.create` while missing newer features or returning provider-specific errors. Treat OpenAI-compatible as a starting point for migration, not a guarantee of identical behavior.
