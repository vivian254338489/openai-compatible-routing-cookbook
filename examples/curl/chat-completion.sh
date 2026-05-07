#!/usr/bin/env sh
set -eu

: "${OPENAI_API_KEY:?Set OPENAI_API_KEY}"
: "${OPENAI_BASE_URL:=https://api.example.com/v1}"
: "${OPENAI_MODEL_SMART:=provider/model-smart}"

curl "$OPENAI_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"model\": \"$OPENAI_MODEL_SMART\",
    \"messages\": [
      {\"role\": \"user\", \"content\": \"Summarize task-based model routing in one sentence.\"}
    ]
  }"
