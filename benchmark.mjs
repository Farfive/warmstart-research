// Fixed expectations chosen by the catalog maintainer before the first run.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { encode } from "gpt-tokenizer/encoding/o200k_base";

const cases = [
  ["sales pipeline", "mini-crm"],
  ["appointment scheduling", "booking-app"],
  ["agent approvals", "agent-approval"],
  ["rag permissions", "rag-access-tests"],
  ["invoice pdf", "invoice-generator"],
  ["customer tickets", "support-inbox"],
  ["kanban", "kanban-board"],
  ["landing page", "landing-page"],
  ["customer portal", "enterprise-saas"],
  ["expense tracker", "budget-tracker"],
  ["chatbot", "ai-chat-app"],
  ["product roadmap", "product-roadmap"],
  ["feedback survey", "forms-surveys"],
  ["online shop", "online-store"],
  ["csv python", "py-read-csv"],
  ["parse amount", "py-parse-amount"],
  ["regression risk", "change-impact"],
  ["new repository orientation", "repo-onboarding"],
  ["review pull request", "code-review"],
  ["python api", "fastapi-service"],
];
const modes = { standard10: [10, false], compact10: [10, true], compact3: [3, true] };
const client = new Client({ name: "warmstart-research", version: "1.0.0" });
const transport = new StreamableHTTPClientTransport(new URL("https://warmstart.pl/mcp"), {
  requestInit: {
    headers: { "user-agent": "Warmstart-Research/1.0", cookie: "warmstart_internal=1" },
  },
});
const rows = [];
try {
  await client.connect(transport);
  for (const [query, target] of cases) {
    for (const [mode, [limit, compact]] of Object.entries(modes)) {
      const result = await client.callTool({
        name: "list_templates",
        arguments: { query, limit, compact },
      });
      if (result.isError || !Array.isArray(result.structuredContent?.templates)) throw Error(query);
      const ids = result.structuredContent.templates.map((t) => t.id);
      if (ids.length > limit) throw Error("Unexpected result count");
      rows.push({
        query,
        target,
        mode,
        ids,
        hit: ids.includes(target),
        textTokens: encode(result.content[0].text).length,
        resultTokens: encode(JSON.stringify(result)).length,
      });
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }
} finally {
  await client.close();
}
const summary = {};
for (const mode of Object.keys(modes)) {
  const group = rows.filter((r) => r.mode === mode);
  summary[mode] = {
    hits: group.filter((r) => r.hit).length,
    textTokens: group.reduce((n, r) => n + r.textTokens, 0),
    resultTokens: group.reduce((n, r) => n + r.resultTokens, 0),
  };
}
console.log(JSON.stringify({ date: new Date().toISOString(), summary, rows }, null, 2));
