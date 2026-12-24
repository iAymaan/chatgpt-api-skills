# ChatGPT API Skills

An independent open-source collection of 17 Agent Skills for **Codex**, eligible **ChatGPT** workspaces, and developers using the **OpenAI API**. Examples are generic and do not rely on any private project or user data.

**[Download the complete v0.6.0 source package](./ChatGPT-API-Skills-v0.6.0.zip)** · Apache-2.0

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
| Frontend design | [ZIP](./chatgpt-frontend-design.zip) | Design and deliver an original mobile and RTL-friendly HTML prototype. |
| Web app checks | [ZIP](./chatgpt-webapp-checks.zip) | Test functional behavior, layout, and keyboard navigation. |
| Office and PDF review | [ZIP](./chatgpt-office-review.zip) | Review Word, Excel, PowerPoint and PDF outputs before sharing. |
| Skill authoring | [ZIP](./chatgpt-skill-authoring.zip) | Test routing and package a basic Agent Skill. |
| Debugging evidence | [ZIP](./chatgpt-debug-proof.zip) | Record what failed before the fix and what actually passed afterward. |
| Batch recovery | [ZIP](./openai-batch-recovery.zip) | Match Batch API results to original requests and prepare an offline review file for explicit expirations. |
| Lesson to game | [ZIP](./lesson-to-game.zip) | Turn a lesson into a playable game with feedback and rewind. |
| Response contract | [ZIP](./openai-response-contract.zip) | Hold refusals, incomplete output, invalid JSON, and failed business checks before saving records. |

[Open the bilingual catalog website](https://iaymaan.github.io/chatgpt-api-skills/) · [Try the lesson game](https://iaymaan.github.io/chatgpt-api-skills/lesson-game-demo.html) · [Game-Anything upstream reference](https://github.com/HKUDS/Game-Anything/tree/bbae0f1e1d4c1fdb67d4365a8f23475aff572d6d)

See [the GitHub research and selection notes](./CLAUDE-COMPARISON.md) and how to use them without a Skills tab.

## GitHub skills reference | مرجع المهارات

The [live catalog](./skill-catalog.html) lists **11,549 entries**: **17 project skills**, **5 licensed mirrors**, and **11,527 upstream and registry links**. The [research notes](./CATALOG.md) describe an earlier snapshot.

- [Search the Arabic/English catalog online](https://iaymaan.github.io/chatgpt-api-skills/) or [download the offline HTML](./skill-catalog.html).
- [JSON index](./skills-index.json) · [Counts by repository](./CATALOG-SOURCES.md) · [Earlier 10,417-entry toolkit snapshot](./Skill-Catalog-Toolkit.zip)

Reference links are not bundled, installed, or tested. Mirrors preserve original license notices and are not enabled in the main plugin. A public GitHub repository does not by itself grant rights to republish its contents.

## AI Workkit resource library

[Search all six bilingual libraries](./search.html): 11,549 skill references; 11,549 prompts; 11,549 image prompts; 11,549 templates; 11,549 workflows; 11,549 agent instruction profiles. Search runs in the browser over public titles, summaries and categories. Identical prompts appearing in more than one section are grouped in combined results. Each library uses a compressed searchable index and separate, lazily loaded data parts. The gzip archives contain ordinary JSON, and can be decompressed with Python or standard gzip tools. Search uses section-specific compressed indexes; identical cross-listed prompts are merged in combined results. To rebuild unified search indexes from the public library archives, run `python3 build-search-index.py`. The current search manifest is [search-manifest-v3.json](./search-manifest-v3.json); the former search-index.json is a previous release snapshot. Resources are templates or reference materials, not claims of model execution or validation.

## Install the Codex plugin

Download and extract the full source ZIP, then open a terminal in the extracted **chatgpt-api-skills** folder:

    codex plugin marketplace add .
    codex plugin add chatgpt-api-skills@chatgpt-api-skills-registry

This release is distributed as a source archive, so start from the extracted folder, not the GitHub repository root. For an eligible ChatGPT workspace that shows **Skills → Upload skill**, use an individual ZIP above. No Skills tab? Extract the ZIP and attach or paste its SKILL.md into a normal chat as task instructions. That is manual use, not installation. See [ChatGPT Skills availability](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).

API examples need a separate OpenAI project key for live requests. The package was installed locally into Codex and checked with offline tests; no paid API calls were made. Usage Saver does not guarantee a percentage reduction. The retired OpenAI Videos API and a hosted Genie-style world generator are not provided.

## بالعربي

الحزمة مفتوحة لأي مطوّر، وفيها 17 مهارة وأمثلة عامة. نزّل ملف المصدر الكامل وفكّه للتثبيت في Codex. لو عندك خيار رفع المهارات داخل ChatGPT، نزّل ZIP المهارة المطلوبة من الجدول. لو خيار المهارات غير متاح، فكّ الضغط وأرفق ملف SKILL.md في محادثة عادية كتعليمات للمهمة. ده استخدام يدوي، مش تثبيت دائم. المشروع مستقل وغير تابع لـOpenAI.
