# `src/routes/llms.txt`

Root LLM discovery endpoint.

## Files

- `+server.js`: returns `/llms.txt` as Markdown/plain text using the shared generator in `src/lib/data/llm-context.js`.

## Purpose

Provides a concise map of the site with contact, pricing, quote preparation, browser WebMCP, remote MCP, selected services and links to public work examples near the top. The complete content catalog remains in `/llms-full.txt`.

## Common Patterns

- Keep this endpoint generated from shared content instead of hand-maintaining route lists.
- Use root file-style routing so the public URL is `/llms.txt`, not a trailing-slash page.

## How To Extend

Update `src/lib/data/llm-context.js` when new guidance is needed. The concise guide pulls its core service links, pricing and selected work notes from the same content model used by the website. The full guide includes all service, skill, blog and location details.

## Suggested Improvements

- Run `node scripts/verify-public-mcp.mjs` against the local dev server to verify size, early contact and MCP guidance, metadata and preservation of the full guide.
