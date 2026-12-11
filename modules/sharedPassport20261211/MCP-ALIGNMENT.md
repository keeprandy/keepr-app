# Passport, KeeprLink and MCP alignment

This Passport work changes presentation and public projection adapters in the Keepr app preview. It does not replace or reconfigure the ChatGPT MCP connection.

## Existing surfaces

| Surface | Existing purpose / contract | Boundary |
| --- | --- | --- |
| /k/{KAC} | Public Story, now presented as Passport | Saved PublicConfig and deliberately shared items |
| /k/{KAC}/ai and /api/k/{KAC}/context?purpose=llm_context | Public KeeprLink export: keepr.link.context.v2 | Anonymous public projection; no delegated operation authority |
| Authenticated MCP Context Bridge | keepr.chatgpt_context_bridge.v1; get_context | OAuth keepr.context.read, exact authorized Asset/System/job scope and minimum-sufficient relevant context |
| Portfolio assistant connection | Authorized discovery plus scoped context/work tools | Existing connection, tool catalog and delegated grants; one public KAC grants no portfolio access |

Source references inspected: lib/keeprContextBridgeMcpServer.js (CONTRACT, getContext, bridgeTools), api/mcp.js (registered get_context and OAuth read scope), lib/optionDStagingReadOnlyRuntime.js (separate staging delegation), lib/keeprLinkContext.js (existing public purposes and instructions), docs/KEEPR-OPERATOR-CONTRACT-V1.md (actor/target/authority/provenance requirements).

The Passport's externally invented v3 context envelope has been removed. A view adapter maps the already-filtered public facts into the existing KeeprLink v2 object/identity, systems, applicable_resources, operational_history, relationships, context_summary and instructions fields. It does not call an MCP write operation or advertise a new tool catalog. The internal presentation model is not a new public API.

Public Action URLs remain existing request forms. They are distinct from MCP verbs and are not claims of work execution, booking, provider acceptance or approval. A connected assistant must consult its existing tool catalog and current authority. This preview adds no write scope, OAuth grant, registration, consent, approval workflow or MCP tool.

Read-only is a permission of the current public projection / read connection, not a product-level restriction that Keepr can never support governed actions. Human-facing copy now explains that requests/changes follow the connected account's permissions and approval process; machine-readable public access remains public_read_only.

## MCP facts and verification limits

The connected Keepr Staging tools advertise portfolio discovery, get_context, current work and operator capabilities, with separate governed proposal/execute tools where delegated. These are staging interfaces and are not evidence of production authorization. A live read-only comparison returned reauthentication required. No reconnect flow, OAuth configuration, client registration, scope expansion or tool-catalog change was performed. The audit continued against existing source and declared contracts.

The existing public production AI page showed eight system descriptors plus many legacy resource descriptors, including unreviewed receipt/insurance filenames. The adapter restores the permitted system descriptors through the existing anonymous exact-KAC source manifest. It does not copy legacy private/unreviewed resource metadata wholesale. The current public source manifest has no published source files for the Yamaha. This is recorded as not shared, never as proof that no sources, provider, plan or history exist.

The year field remains unknown when the database has no structured year. The display name is not silently promoted to a canonical fact. A synthetic reviewed, dated highlight is used to test an agent answering a history question with source; no owner record was published by engineering.

## Routing

Public Open in Keepr now uses the released Story route names/parameters, opens a separate same-origin tab and retains the exact target asset. A missing or unauthorized explicit asset no longer falls back to the first vehicle/home/other asset. This does not grant asset access or alter authentication. Full signed-out sign-in return and all role combinations remain separate acceptance checks.

## Link-first assistant handoff

The Passport and public AI page expose ChatGPT, Claude and Gemini handoffs. Only the public Passport address and a short question starter travel to the assistant, never owner data or credentials. ChatGPT uses its web q parameter with an explicit clipboard fallback; this web parameter is not treated as a guaranteed vendor API. Claude and Gemini use copy-and-open, with an explicit paste instruction. Public context can also be copied for assistants unable to retrieve URLs. No claim is made that every assistant can browse.

The base Passport response advertises its existing AI and JSON representations through HTTP Link alternate headers and visible HTML links. A request for application/json at the same KAC returns the existing keepr.link.context.v2 public projection. Ordinary browser requests retain the Passport. Sharing disabled still returns unavailable; request parameters and Accept cannot increase authority.
