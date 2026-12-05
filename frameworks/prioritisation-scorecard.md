# AI Prioritisation Scorecard

> RICE, adjusted for AI. Standard RICE ignores two things that sink AI features: whether the data exists and whether a wrong answer is tolerable.

## Formula

**Score = (Reach x Impact x Confidence x Data readiness) / (Effort x Error cost)**

| Factor | Scale | How to score |
|---|---|---|
| Reach | Users or transactions per quarter | Use a real count from analytics |
| Impact | 0.25, 0.5, 1, 2, 3 | 3 = removes the task, 1 = clearly faster, 0.25 = barely noticed |
| Confidence | 50%, 80%, 100% | 100% = prototype tested with users, 50% = idea only |
| Data readiness | 0.25, 0.5, 1 | 1 = data exists, clean and accessible. 0.5 = exists, needs work. 0.25 = must be created |
| Effort | Person-months | Include eval set, guardrails and monitoring, not only the build |
| Error cost | 1, 2, 3 | 1 = user shrugs and retries. 2 = wrong decision, recoverable. 3 = money, legal or safety |

## Worked example

| Idea | Reach | Impact | Conf. | Data | Effort | Error cost | Score |
|---|---|---|---|---|---|---|---|
| Draft replies for support agents | 12,000 | 1 | 80% | 1 | 3 | 1 | 3,200 |
| Auto-categorise incoming invoices | 8,000 | 2 | 80% | 0.5 | 4 | 2 | 800 |
| Natural-language search over the catalogue | 20,000 | 1 | 50% | 1 | 5 | 1 | 2,000 |
| Automated credit decision narrative | 3,000 | 3 | 50% | 0.5 | 6 | 3 | 125 |

Figures are illustrative. The pattern is the point: the credit feature has the highest impact per user and the lowest score, because data is half-ready and a wrong answer is expensive.

## Gate questions

Score the idea only if all four are yes.

| # | Question |
|---|---|
| 1 | Can we name the user and the task in one sentence? |
| 2 | Can we get 100 real examples of the input today? |
| 3 | Can an expert tell a good output from a bad one in under 1 minute? |
| 4 | Is there a safe fallback when the model is wrong? |

A no on question 2 or 3 means the first project is the data or the rubric, not the feature.

## Reading the result

| Outcome | Next step |
|---|---|
| Top 3 by score | Write the [PRD](../templates/llm-feature-prd.md) and the [eval plan](../templates/eval-plan.md) |
| High impact, data readiness 0.25 | Fund the data work first, re-score next quarter |
| Error cost 3 | Human in the loop is mandatory. Add the row to the [risk register](../templates/ai-risk-register.md) |
| Confidence 50% | Run a 1-week prototype before committing effort |
