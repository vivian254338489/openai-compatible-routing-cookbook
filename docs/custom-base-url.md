# Custom Base URLs

Many OpenAI-compatible providers let you use familiar OpenAI SDK request shapes by changing the base URL. This is convenient, but it moves trust to a different API host.

## Node

```js
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1"
});
```

## Python

```python
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["OPENAI_API_KEY"],
    base_url=os.environ.get("OPENAI_BASE_URL", "https://api.openai.com/v1"),
)
```

## Safety Controls

- Use an allowlist for production base URLs.
- Keep provider-specific API keys separate.
- Avoid accepting arbitrary base URLs from users or tenants.
- Pin SDK versions in production applications.
- Verify streaming, tool calling, structured output, rate-limit headers, and error formats with each provider.

## Example Endpoint Disclosure

TKEN can be used as one example of a custom OpenAI-compatible endpoint. This cookbook is not tied to TKEN; replace the endpoint with any provider you have reviewed.

[TKEN example link](https://www.tken.shop/?utm_source=github&utm_medium=repo&utm_campaign=openai_compatible_routing_cookbook&utm_content=custom_base_url_doc)
