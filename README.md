# Warmstart Research

| Study | Date | Finding |
| --- | --- | --- |
| [Do templates save tokens in Claude Code?](claude-code-sessions/) | 24 December 2026 | No: in 18 complete sessions the template cost 23% to 38% more |
| [How much MCP context does template search need?](#how-much-mcp-context-does-template-search-need) | 20 December 2026 | Three compact results cut result tokens by 36.6% |

## How much MCP context does template search need?

We ran 20 fixed searches against [Warmstart](https://warmstart.pl/?utm_source=github&utm_medium=referral&utm_campaign=mcp_retrieval), a public read-only Model Context Protocol server. Returning up to three compact results cut serialized result tokens by **36.6%**. The expected template appeared in **16 of 20** searches in all three modes.

[Read the study](https://warmstart.pl/research/?utm_source=github&utm_medium=referral&utm_campaign=mcp_retrieval) · [Raw results](results.json) · [Experiment code](benchmark.mjs)

### Results from 20 December 2026

| list_templates settings | Target found | Text tokens | Serialized SDK result tokens |
| --- | ---: | ---: | ---: |
| Standard, limit 10 | 16/20 | 1,054 | 4,241 |
| Compact, limit 10 | 16/20 | 1,054 | 3,544 |
| Compact, limit 3 | 16/20 | 761 | 2,687 |

Compact mode alone left the text length unchanged. It removes metadata from the structured result. A client reading only the text saw a **27.8%** reduction when we also shortened the list. An agent that needs more candidates may pay for a second request.

### What failed?

The same four author-selected targets were missing in every mode.

| Query | Expected ID |
| --- | --- |
| agent approvals | agent-approval |
| customer portal | enterprise-saas |
| regression risk | change-impact |
| new repository orientation | repo-onboarding |

Only three searches returned more than three entries in standard mode. A different target could be relevant, especially for ambiguous requests like “customer portal”. These examples measure candidate inclusion on a small maintainer-selected set. We did not test a model’s final selection or whether it finished a task.

### Reproduce the experiment

Use Node.js 24 and npm. The benchmark makes 60 read-only tool calls to the live Warmstart catalog. Catalog updates can change the results.

```sh
npm ci --ignore-scripts
node benchmark.mjs > rerun.json
```

Compare the summary and the per-query IDs to [results.json](results.json). Each query has one target ID selected before running the experiment. A hit means that ID appeared anywhere on the first page. We used o200k_base to count the first text block separately from the entire JSON-stringified SDK result. The latter includes both structured data and text. Do not add these columns. We excluded requests, network framing, model generation and cache costs. No paid inference ran.

## Try the free tools

- [AI token savings calculator](https://warmstart.pl/tools/token-calculator/?utm_source=github&utm_medium=referral&utm_campaign=mcp_retrieval) compares real session counts, including cache reads and writes. Enter your own rates.
- [Lovable prompt generator](https://warmstart.pl/lovable/prompt-generator/?utm_source=github&utm_medium=referral&utm_campaign=mcp_retrieval) turns a business flow into an editable prompt with roles and an acceptance test.
- [CRM example](https://warmstart.pl/lovable/crm/?utm_source=github&utm_medium=referral&utm_campaign=mcp_retrieval) shows a deal reopening scenario with a revenue check.

Maintained by the author of Warmstart. This repository contains the experiment and its observations. Suggestions for harder queries are welcome in Issues.
