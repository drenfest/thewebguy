# The Web Guy public MCP

The remote MCP server is available at `https://thewebguy.app/mcp` after deployment. It uses the official Model Context Protocol TypeScript SDK over Streamable HTTP. The public catalog and pricing are shared with the existing browser WebMCP tools and website.

## Connection

Configure a remote MCP client with the following settings.

```json
{
  "type": "streamable-http",
  "url": "https://thewebguy.app/mcp"
}
```

The endpoint supports the 2026-07-28 per-request protocol and the 2025-11-25 legacy initialization flow. It exposes public, read-only tools and requires no API key. Use HTTP POST with the standard MCP content negotiation and protocol headers. It does not maintain client sessions or offer an independent GET event stream.

| Tool | Purpose |
| --- | --- |
| `search_website_support` | Find services, skills, guides, work examples, locations and public listings. |
| `get_service_details` | Read the scope of an exact service path returned by search. |
| `get_work_example` | Read a published anonymized work note and its observed result. |
| `get_quote_information` | Read published pricing, quote and approval conditions. |
| `get_website_support_faqs` | Read frequently asked questions. |
| `calculate_hourly_planning_range` | Multiply caller-supplied labor hours by the published hourly range. |
| `prepare_quote_request` | Prepare a structured, reviewable task brief with a contextual contact link. |

The planning range is arithmetic based on the supplied hours. There is no automated assessment of implementation hours, final pricing, delivery date or availability. The development-only `local-intake` sandbox uses simulated job fixtures and is not connected to the public server.

## Quote request workflow

1. Search for the relevant service and read its scope.
2. Prepare a quote brief containing the task description and expected result. Supply the relevant public website URL, service path, timing and engagement type when known. The optional hours assumption can produce a planning range using the published rates.
3. Review the draft with the visitor. Obtain their permission before sending their name, reply email and approved brief through the [website contact form](https://thewebguy.app/contact/#request-form). In a compatible browser, use the existing `submit_website_request` WebMCP tool after approval.
4. The Web Guy reviews the request and follows up about scope and cost. Paid work begins after approval.

Remote MCP prepares drafts only. It does not send emails, create leads, schedule meetings, accept payments, persist requests or fetch caller-supplied URLs. Do not include credentials, tokens or private customer data in the brief.

The existing browser WebMCP/contact flow retains its human confirmation, spam protections, existing delivery and conversion tracking. Remote requests have origin/host checks, a 16 KB request body limit, strict input validation and a bounded process-local request budget. The published endpoint uses HTTPS.

## Local verification

Start the website locally, then run these commands from the repository root.

```powershell
npm run dev -- --port 4199 --strictPort
```

In another terminal:

```powershell
node scripts/verify-public-mcp.mjs http://127.0.0.1:4199
node scripts/verify-webmcp.mjs http://127.0.0.1:4199
npm test --prefix local-intake
npm run build
```

The remote tests use synthetic briefs, call the real local HTTP endpoint and exercise both protocol versions, invalid calls, discovery metadata and abuse handling. Browser verification intercepts contact submission responses. No real requests or messages are sent by these checks.

## Public discovery and registry metadata

- The concise discovery file will be available at `https://thewebguy.app/llms.txt`.
- The comprehensive content and citations remain at `https://thewebguy.app/llms-full.txt`.
- Registry metadata is maintained at the repository root in `server.json` and served at `https://thewebguy.app/server.json`.
- Registry namespace is `io.github.drenfest/thewebguy`, version `1.0.0`, title `The Web Guy`.
- The remote listing uses the HTTPS endpoint only. No public source repository or package is required.

### Publication after release approval

Approval to publish the endpoint precedes registry submission. After the deployment, verify that the public endpoint responds to initialization/discovery, lists the seven tools and allows read-only calls, and that `server.json` matches the reviewed metadata.

1. Search the [official registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.drenfest%2Fthewebguy) for the exact name and endpoint to avoid duplicate listings.
2. Follow the [official remote server publishing instructions](https://modelcontextprotocol.org/registry/remote-servers) and [authentication instructions](https://modelcontextprotocol.org/registry/authentication). Authenticate the publisher as `drenfest`, verify the namespace, and publish the root `server.json` with the official publisher CLI. Review any required terms with the account holder before accepting them.
3. Confirm the record through the Registry API at the search URL above.
4. Check [Glama's remote connectors](https://glama.ai/mcp/connectors). Its documented hourly sync imports official Streamable HTTP Registry listings. A separate hosted endpoint submission is available if needed via the [Glama instructions](https://glama.ai/mcp/faq). Check for the imported listing before submitting anything manually.
5. Verify the Glama connector's displayed URL and health. Use its supported ownership verification if requested. Keep the source repository private.

Listing status at preparation is pending deployment and verification. Do not claim success until the public records exist.
