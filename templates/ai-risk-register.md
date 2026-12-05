# AI Risk Register

> One row per risk. Score = Likelihood x Impact, each 1 to 5. Anything 15 or above needs a named owner and a control before launch.

## Scoring

| Score | Likelihood | Impact |
|---|---|---|
| 1 | Rare, under 1 in 10,000 requests | Cosmetic, no user harm |
| 2 | Unlikely, 1 in 1,000 | Minor rework for the user |
| 3 | Possible, 1 in 100 | Wrong decision, recoverable |
| 4 | Likely, 1 in 20 | Financial loss or complaint |
| 5 | Frequent, 1 in 5 or more | Regulatory breach or safety issue |

| Band | Score | Rule |
|---|---|---|
| Low | 1 to 6 | Accept and monitor |
| Medium | 8 to 12 | Control required, review monthly |
| High | 15 to 25 | Control and owner required before launch |

## Register

| ID | Risk | Category | L | I | Score | Control | Owner | Status |
|---|---|---|---|---|---|---|---|---|
| R1 | Model states something not in the source data | Hallucination | 3 | 4 | 12 | Grounding with citations, groundedness eval at 95% | Product lead | Open |
| R2 | User input overrides system instructions | Prompt injection | 3 | 4 | 12 | Input filtering, tool permission limits, adversarial eval set | Security lead | Open |
| R3 | Personal or regulated data sent to the model | Privacy | 2 | 5 | 10 | Redaction before the call, data processing agreement, no-training terms | Privacy officer | Open |
| R4 | Output used for a decision the feature was not designed for | Misuse | 3 | 3 | 9 | Scope statement in the UI, refusal on out-of-scope requests | Product lead | Open |
| R5 | Quality drops after a model or prompt change | Regression | 4 | 3 | 12 | Golden set re-run on every change, 2-point drop blocks release | Engineering lead | Open |
| R6 | Cost per request exceeds budget at volume | Commercial | 3 | 3 | 9 | Token caps, caching, smaller model for simple requests | Finance partner | Open |
| R7 | Provider outage or rate limit | Availability | 2 | 4 | 8 | Timeout, retry, non-AI fallback path | Engineering lead | Open |
| R8 | Different quality across user groups or languages | Fairness | 2 | 4 | 8 | Sliced evals by segment, review gaps over 5 points | Data science lead | Open |
| R9 | No record of what the model was shown or said | Auditability | 2 | 4 | 8 | Trace logging with retention policy | Compliance partner | Open |
| R10 | Users trust output without checking | Over-reliance | 3 | 3 | 9 | Source links, confidence cues, human review on high-impact actions | UX lead | Open |

Owners and scores above are a worked example. Re-score every row and name real owners for your own feature.

## Control mapping

| Framework | Where it applies |
|---|---|
| ISO 27001 | Access control, logging, supplier management for the model provider |
| SOC 2 | Change management on prompts and models, monitoring evidence |
| OWASP Top 10 for LLM applications | R2, R3 and insecure output handling |
| Essential Eight | Patching and access hardening on the hosting environment |

## Review cadence

| Trigger | Action |
|---|---|
| Before launch | Full review, all High risks closed or accepted in writing |
| Model, prompt or data source change | Re-score affected rows |
| Incident | Add or re-score within 5 working days |
| Quarterly | Full review with risk or compliance |
