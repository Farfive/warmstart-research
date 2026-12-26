# Do templates save tokens in Claude Code? 18 complete sessions

No, not in this test. Claude Code built the same small CRM nine times from an empty folder and nine times from a [ready-made template](https://warmstart.pl/t/mini-crm/?utm_source=github&utm_medium=referral&utm_campaign=templates). The sessions that started from the template cost **23% to 38% more**. All 18 apps passed a hidden test.

[Read the study](https://warmstart.pl/token-savings/?utm_source=github&utm_medium=referral&utm_campaign=templates) · [JSON](sessions.json) · [CSV](sessions.csv)

## Results from 24 December 2026

Averages of three sessions per row.

| Round | Start | Cost | Minutes | Output tokens | Cache reads | Cache writes |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | From scratch | $0.63 | 3.6 | 37,810 | 338,263 | 55,286 |
| 1 | From the template | $0.88 | 4.5 | 34,556 | 1,062,283 | 105,839 |
| 2 | From scratch | $0.57 | 4.0 | 34,543 | 329,052 | 47,951 |
| 2 | From the template | $0.75 | 3.5 | 29,790 | 659,466 | 95,442 |
| 3 | From scratch | $0.49 | 3.7 | 30,151 | 207,099 | 41,286 |
| 3 | From the template | $0.60 | 2.8 | 19,960 | 923,432 | 76,671 |

- **Round 1:** the brief differed from the template in many places. The template cost 38% more.
- **Round 2:** the same brief, after the template got a list of what to change where. 31% more.
- **Round 3:** the template lacked only one field. 23% more.

The template sessions wrote fewer output tokens, but they read a finished project of about 3,000 lines first and kept re-reading it from the cache. That cost more than the writing it saved.

What the template did give: 26 to 40 automated tests in the finished app, against 7 to 18 from scratch.

## Data

Each row is one complete session.

| Column | Meaning |
| --- | --- |
| `round` | 1, 2 or 3, as above |
| `arm` | `scratch` (empty folder) or `template` (Warmstart mini-crm) |
| `usd` | Cost as reported by Claude Code at API list prices |
| `minutes` | Duration of the session |
| `output` | Output tokens |
| `cacheRead`, `cacheWrite` | Tokens read from and written to the prompt cache |

Check the averages yourself with Node.js, no packages needed:

```sh
node summary.mjs
```

## Limits

- One kind of app, one model (Claude Sonnet 5.6 in Claude Code 2.1.354) and three runs per row. Other tasks can come out differently either way.
- These apps are small. A bigger app takes more to write from scratch, so the result may turn there. That was not tested.
- The list of what to change where was written after round 1, and round 2 used the same brief.
- Looks, security and how easy the code is to maintain were not scored.
- The briefs and the hidden test are not in this repository, so you can check the calculation here but not repeat the sessions exactly.
- The author of the study also makes the template.

## Cite

> Warmstart (2026). Claude Code sessions building a small CRM from scratch and from a template. https://github.com/Farfive/warmstart-research/tree/main/claude-code-sessions

The data is available under the [Apache 2.0 license](https://www.apache.org/licenses/LICENSE-2.0).
