# ChatGPT API Skills

An independent open-source collection of nine Agent Skills for **Codex**, eligible **ChatGPT** workspaces, and developers using the **OpenAI API**. Examples are generic and do not rely on any private project or user data.

**[Download the complete v0.2.0 source package](./ChatGPT-API-Skills-v0.2.0.zip)** · Apache-2.0

| Skill | Download | Purpose |
|---|---|---|
| API development | [ZIP](./openai-api-dev.zip) | Responses, structured outputs, streaming, tools and SDK patterns |
| API CLI | [ZIP](./openai-api-cli.zip) | Inspect or run request examples from a terminal |
| Embeddings and retrieval | [ZIP](./openai-embeddings-rag.zip) | File Search, vector stores and citations |
| Live voice | [ZIP](./openai-live-api-dev.zip) | GPT-Live and Realtime fundamentals with an audio demo |
| Media workflows | [ZIP](./openai-media-workflows.zip) | Image and audio-API guidance and a local stills-to-video tool |
| Interactive scenes | [ZIP](./openai-interactive-worlds.zip) | Small offline browser simulation, not generated world video |
| Codex Usage Saver | [ZIP](./codex-usage-saver.zip) | Reduce unnecessary context and retries without skipping verification |
| Offline output evals | [ZIP](./openai-offline-evals.zip) | Catch regressions in saved model outputs without calling the API |
| API usage audit | [ZIP](./openai-usage-audit.zip) | Audit token counts, missing telemetry, and budget limits offline |

## Install the Codex plugin

Download and extract the full source ZIP, then open a terminal in the extracted **chatgpt-api-skills** folder:

    codex plugin marketplace add .
    codex plugin add chatgpt-api-skills@chatgpt-api-skills-registry

This release is distributed as a source archive, so start from the extracted folder, not the GitHub repository root. For an eligible ChatGPT workspace that shows **Skills → Upload skill**, use an individual ZIP above. See [ChatGPT Skills availability](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).

API examples need a separate OpenAI project key for live requests. The package was installed locally into Codex and tested with 18 offline tests; no paid API calls were made. Usage Saver does not guarantee a percentage reduction. The retired OpenAI Videos API and a hosted Genie-style world generator are not provided.

## بالعربي

الحزمة مفتوحة لأي مطوّر، وفيها تسع مهارات وأمثلة عامة. نزّل ملف المصدر الكامل وفكّه للتثبيت في Codex. لو عندك خيار رفع المهارات داخل ChatGPT، نزّل ZIP المهارة المطلوبة من الجدول. المشروع مستقل وغير تابع لـOpenAI.
