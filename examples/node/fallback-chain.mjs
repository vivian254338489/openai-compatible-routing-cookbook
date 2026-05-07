import OpenAI from "openai";

function createProvider({ name, baseURL, apiKey, model }) {
  if (!baseURL || !apiKey) return null;
  return {
    name,
    baseURL,
    client: new OpenAI({ baseURL, apiKey }),
    model
  };
}

const providers = [
  createProvider({
    name: "primary",
    baseURL: process.env.OPENAI_BASE_URL,
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL_SMART || "provider/model-smart"
  }),
  createProvider({
    name: "secondary",
    baseURL: process.env.FALLBACK_BASE_URL,
    apiKey: process.env.FALLBACK_API_KEY,
    model: process.env.FALLBACK_MODEL || "provider/model-balanced"
  })
].filter(Boolean);

async function completeWithFallback(messages) {
  const attempts = [];

  for (const provider of providers) {
    const started = Date.now();
    try {
      const response = await provider.client.chat.completions.create({
        model: provider.model,
        messages,
        timeout: 10000
      });
      return {
        provider: provider.name,
        model: provider.model,
        attempts,
        content: response.choices?.[0]?.message?.content || ""
      };
    } catch (error) {
      attempts.push({
        provider: provider.name,
        model: provider.model,
        latencyMs: Date.now() - started,
        error: error.status || error.name || "unknown"
      });
    }
  }

  throw new Error(`All providers failed: ${JSON.stringify(attempts)}`);
}

const result = await completeWithFallback([
  { role: "user", content: "Draft a one-sentence changelog entry for a faster routing policy." }
]);

console.log(JSON.stringify(result, null, 2));
