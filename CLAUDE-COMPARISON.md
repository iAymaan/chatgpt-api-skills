# GitHub skills: shortlist and implementation choices

This is a usefulness shortlist, not a measured ranking or a Claude benchmark. We compared the [official Anthropic catalogue](https://github.com/anthropics/skills) with tasks that are repeatable, have outputs you can check, and can degrade gracefully when a ChatGPT workspace lacks tools. The implementation here is original, not Anthropic code or an official OpenAI package.

| Anthropic examples | Our adaptation | Useful result and boundary |
|---|---|---|
| frontend-design, web-artifacts-builder | [ChatGPT Frontend Design](./chatgpt-frontend-design.zip) | Self-contained browser prototype with mobile, Arabic RTL and keyboard checks; no required Claude Artifacts runtime. |
| webapp-testing | [ChatGPT Web App Checks](./chatgpt-webapp-checks.zip) | Repeatable functional browser smoke checks; not a security or penetration testing tool. |
| docx, xlsx, pptx, pdf | [ChatGPT Office Review](./chatgpt-office-review.zip) | Choose native authoring tools when available and verify outputs. An original local inspector supplements, not replaces, visual review. |
| skill-creator | [ChatGPT Skill Authoring](./chatgpt-skill-authoring.zip) | A reusable prompt, routing test design and a minimal offline ZIP packer. |
| claude-api | [OpenAI API Development](./openai-api-dev.zip) | Already covered by the existing OpenAI-focused skill; not duplicated. |
| mcp-builder | Not in this release | Valuable for integrations, but depends more on platform permissions, authentication, deployment and connector availability. |

Anthropic labels its Office/PDF examples source-available rather than open source. No source from those examples is included. Workflow categories are used for comparison only.

## Beyond Anthropic

- [obra/superpowers](https://github.com/obra/superpowers): Its debugging and verification skills inspired [Debugging Evidence](./chatgpt-debug-proof.zip). This uses a small before/after record and does not import the framework or its automation.
- [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills): UI review and React performance are useful reference points. Our current frontend skills avoid requiring React, a hosted preview, or a Vercel account; framework-specific performance work was not added in this release.
- [OpenAI Skills Catalog](https://github.com/openai/skills): A reference for portable packaging and Codex distribution. This bundle remains separate and is not in the official catalog.
- [Microsoft Agent Skills](https://github.com/microsoft/skills): A useful collection for Microsoft SDKs and Azure. It was not bundled here because many tasks are service-specific.

## Use in ChatGPT

In an [eligible workspace with Skills upload enabled](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), choose an individual skill ZIP and review it before installing. The archive has a single named folder with SKILL.md and its own resources. Installation/auto-selection in the workspace still needs a workspace-level test.

If the Skills tab is not available, extract the ZIP, attach or paste the SKILL.md in a normal chat, and say “Use this workflow for this task.” Add any referenced fixture explicitly. This is a manual workaround, not a permanent install, and scripts only run when the chat has suitable execution tools. You can also use the verified local Codex plugin. Live services and unrelated tools are never a prerequisite for the manual workflow.
