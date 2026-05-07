import os
from openai import OpenAI


client = OpenAI(
    api_key=os.environ["OPENAI_API_KEY"],
    base_url=os.environ.get("OPENAI_BASE_URL", "https://api.openai.com/v1"),
)

MODELS = {
    "classify": os.environ.get("OPENAI_MODEL_FAST", "provider/model-fast"),
    "draft": os.environ.get("OPENAI_MODEL_SMART", "provider/model-smart"),
    "code": os.environ.get("OPENAI_MODEL_CODE", "provider/model-code"),
    "long": os.environ.get("OPENAI_MODEL_LONG_CONTEXT", "provider/model-long-context"),
}


def route_task(task):
    if task["type"] == "code":
        return MODELS["code"]
    if task.get("input_tokens", 0) > 24000:
        return MODELS["long"]
    if task["type"] == "classification":
        return MODELS["classify"]
    return MODELS["draft"]


task = {
    "type": "classification",
    "input_tokens": 1000,
    "prompt": "Classify this support ticket as billing, bug, or feature request: I was charged twice.",
}

model = route_task(task)
response = client.chat.completions.create(
    model=model,
    messages=[
        {"role": "system", "content": "Return a short, direct answer."},
        {"role": "user", "content": task["prompt"]},
    ],
)

print(
    {
        "route": task["type"],
        "model": model,
        "content": response.choices[0].message.content,
    }
)
