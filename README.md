# ChatGPT API Skills

[العربية](README.ar.md) · Independent community project by [iAymaan](https://github.com/iAymaan)

A portable library of **seven agent skills** for OpenAI API applications. Inspired by the layout and distribution of [Gemini Skills](https://github.com/google-gemini/gemini-skills); content and examples are written for OpenAI.

| Skill | Covers |
|---|---|
| [API development](skills/openai-api-dev) | Responses, Python/TypeScript SDK examples, structured outputs, tool calls, streaming, and research. |
| [API CLI](skills/openai-api-cli) | Independent Python CLI for text, streams, files, embeddings, File Search, images, and audio. |
| [Embeddings and retrieval](skills/openai-embeddings-rag) | File Search, vector stores, filters, citations, and file ingestion. |
| [Live voice](skills/openai-live-api-dev) | GPT-Live vs. Realtime, WebRTC, credentials, and a local microphone demo. |
| [Media workflows](skills/openai-media-workflows) | Images and audio, storyboards, local ffmpeg rendering, and Sora retirement. |
| [Interactive worlds](skills/openai-interactive-worlds) | Offline playable scene and optional schema-bounded steering design. |
| [Codex Usage Saver](skills/codex-usage-saver) | Explicit opt-in to reduce redundant context, commands, and retries while keeping verification. Includes an offline comparison tool, not a promise of 90% credit savings. |

## Install

### Codex

From a checked-out copy:

    codex plugin marketplace add .
    codex plugin add chatgpt-api-skills@chatgpt-api-skills-registry

In an eligible ChatGPT desktop workspace, open this folder and look for **ChatGPT API Skills** in the Plugins Directory under the repo marketplace. Availability differs by surface. See [OpenAI’s plugin packaging guide](https://developers.openai.com/plugins/build/plugins).

### Agent Skills CLI

    npx skills add iAymaan/chatgpt-api-skills --list
    npx skills add iAymaan/chatgpt-api-skills --skill openai-api-dev

Claude Code and Cursor manifests are included; installs in those clients have not been verified.

### ChatGPT Skills upload

Build individual archives with **python3 scripts/package.py**. If your ChatGPT workspace exposes **Skills → Upload skill**, select the skill ZIP inside **dist/**, not the whole repository. [ChatGPT Skills eligibility](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) depends on the workspace and plan. Plus alone does not imply this control is available.

In Codex, invoke **$codex-usage-saver** when you want tighter scope, targeted tests and reduced repetition. See the [current rate card](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-for-plus-pro-and-business) before making any cost claim.

## Try without a real API call

    python3 skills/openai-api-cli/scripts/oai_skills.py --dry-run respond --model EXAMPLE_MODEL "Hello"
    python3 -m unittest discover -s tests -v

For a live request, configure a project key in the environment and choose a currently supported model. API usage bills separately from ChatGPT. Never put credentials in client JavaScript, prompts, or commits.

**Not one-to-one:** The [Sora 2 Videos API](https://developers.openai.com/api/docs/guides/video-generation) was shut down. This bundle can make storyboards and render supplied stills locally; it does not provide OpenAI generative video, live generated 3D worlds, dedicated music generation, or a Google Decisions-compatible endpoint.

Apache-2.0. OpenAI, ChatGPT, and Codex are used descriptively. This project is not an official OpenAI product or plugin listing.
