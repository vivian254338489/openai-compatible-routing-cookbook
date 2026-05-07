import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1"
});

const models = {
  classify: process.env.OPENAI_MODEL_FAST || "provider/model-fast",
  draft: process.env.OPENAI_MODEL_SMART || "provider/model-smart",
  code: process.env.OPENAI_MODEL_CODE || "provider/model-code",
  long: process.env.OPENAI_MODEL_LONG_CONTEXT || "provider/model-long-context"
};

function routeTask(task) {
  if (task.type === "code") return models.code;
  if ((task.inputTokens || 0) > 24000) return models.long;
  if (task.type === "classification") return models.classify;
  return models.draft;
}

async function run() {
  const task = {
    type: process.argv[2] || "classification",
    inputTokens: Number(process.argv[3] || 1000),
    prompt: "Classify this support ticket as billing, bug, or feature request: I was charged twice."
  };

  const model = routeTask(task);
  const response = await client.chat.completions.create({
    model,
    messages: [
      { role: "system", content: "Return a short, direct answer." },
      { role: "user", content: task.prompt }
    ]
  });

  console.log(JSON.stringify({
    route: task.type,
    model,
    content: response.choices?.[0]?.message?.content || ""
  }, null, 2));
}

run().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
