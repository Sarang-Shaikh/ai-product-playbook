# LLM Feature PRD

> One page per feature. If a section does not apply, write N/A and why.

## 1. Summary

| Field | Entry |
|---|---|
| Feature name | |
| Owner | |
| Target release | |
| Status | Draft, In review, Approved |

**One-line problem:** Who has the problem, how often, and what it costs them today.

**One-line outcome:** The measurable change after launch.

## 2. User and job

| Question | Answer |
|---|---|
| Primary user | |
| Job to be done | When [situation], I want to [action], so I can [outcome] |
| Current workaround | |
| Frequency | Times per user per week |
| Cost of the workaround | Minutes or dollars per occurrence |

## 3. Why a model

Answer both before going further.

- What part of this can be done with rules, lookups or calculations? Do that part without a model.
- What part needs language understanding or generation? Only that part goes to the LLM.

| Step | Deterministic or LLM | Reason |
|---|---|---|
| | | |

## 4. Scope

| In scope | Out of scope |
|---|---|
| | |

## 5. Inputs and outputs

| Item | Detail |
|---|---|
| Input sources | Documents, tables, APIs, user text |
| Data sensitivity | Public, internal, personal, regulated |
| Output format | Free text, structured JSON, classification, action |
| Grounding | Which sources the answer must cite |
| Refusal behaviour | What the feature says when it does not know |

## 6. Success metrics

| Metric | Baseline | Target | How measured |
|---|---|---|---|
| Task success rate | | | |
| Time saved per task | | | |
| Adoption (weekly active users) | | | |
| Human override or edit rate | | | |

## 7. Quality bar

Link to the [eval plan](eval-plan.md). Summarise the launch gate here.

| Dimension | Pass bar |
|---|---|
| Accuracy on golden set | e.g. 90% or higher |
| Groundedness | e.g. 95% of claims traceable to a source |
| Harmful or off-policy output | 0 in red-team set |

## 8. Budgets

| Budget | Limit | Notes |
|---|---|---|
| Latency, p95 | e.g. under 4 s | |
| Cost per request | e.g. under 0.02 USD | |
| Monthly cost at target volume | | Requests x cost per request |

## 9. Failure and fallback

| Failure | Detection | Fallback |
|---|---|---|
| Model wrong or unsure | Confidence signal, validator | Ask a clarifying question or hand off to a human |
| Model or API down | Timeout, error code | Cached answer or non-AI path |
| Source data stale | Freshness check | Show last-updated date, flag the answer |

## 10. Guardrails and compliance

- Data that must never reach the model:
- Topics the feature must refuse:
- Logging and retention:
- Human review points:

Link to the [AI risk register](ai-risk-register.md).

## 11. Observability

| Signal | Tool | Alert threshold |
|---|---|---|
| Traces and prompts | | |
| Eval scores in production | | |
| Cost and token usage | | |
| User feedback (thumbs, edits) | | |

## 12. Rollout

| Stage | Audience | Exit criteria |
|---|---|---|
| Internal | Team only | Eval pass bar met |
| Pilot | 5 to 10% of users | Metrics hold for 2 weeks |
| General | All users | No open high risks |

## 13. Open questions

| Question | Owner | Due |
|---|---|---|
| | | |
