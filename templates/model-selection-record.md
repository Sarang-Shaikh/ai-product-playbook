# Model Selection Decision Record

> One record per model decision. Worked example below: Offer Assistant for LoyaltyOS, a fictional loyalty SaaS product. Every model, figure, date and owner is illustrative. Replace the entries with your own.

Use this record to answer the first question in most architecture reviews: why this model? It keeps the options, the criteria, the scores and the decision on one page. Write a new record whenever the model changes.

## 1. Summary

| Field | Entry |
|---|---|
| Record ID | MSR-001 |
| Feature | Offer Assistant, see the [PRD](llm-feature-prd.md) |
| Decision | Use Model A, pinned version, for offer drafting |
| Status | Accepted |
| Decision date | 2026-11-18 |
| Decision owner | Product lead, Loyalty |
| Review due | 2027-05-18, or earlier if a trigger in section 9 fires |

## 2. Context

| Question | Answer |
|---|---|
| What does the model do | Writes the offer title and message in brand voice, and summarises the expected result |
| What does it not do | Segment choice, cost and margin maths, and rule checks. These stay in code |
| Volume | 500 merchants x 8 offers = 4,000 drafts a month at target |
| Calls per request | 2 model calls per draft |
| Data sent to the model | Brand guide, past offers and segment counts. No member personal data |
| Why decide now | Model A was the working assumption during build. This record tests it against 2 alternatives before pilot |

## 3. How the decision is made

Hard gates come first. An option that fails a gate is out, whatever its total score. Scores only rank the options that pass.

```mermaid
flowchart TD
    A[List the options] --> B[Measure each option on the same test set]
    B --> C{Passes every hard gate?}
    C -- No --> D[Reject and record the reason]
    C -- Yes --> E[Score against weighted criteria]
    E --> F[Pick the highest total]
    F --> G[Record the decision and review triggers]
```

## 4. Options considered

| Option | Type | Hosting | Why it is on the list |
|---|---|---|---|
| Model A | Large general model | Provider API, Australian region | Used in the prototype |
| Model B | Small general model | Provider API, Australian region | Cheaper and faster, same provider |
| Model C | Open-weight model | Self-hosted in the LoyaltyOS cloud account | Full control of data and versions |

## 5. Criteria and weights

Weights add up to 100. Agree them before anyone sees the results, so the scores cannot be bent to fit a favourite.

| Criterion | What is measured | Source of the requirement | Hard gate | Weight |
|---|---|---|---|---|
| Quality | Correctness on the 100-case golden set | [Eval plan](eval-plan.md), section 3 | 90% or higher | 30 |
| Latency | End-to-end p95 per draft | PRD budgets | Under 6 s | 15 |
| Cost per request | Model cost per draft, both calls | PRD budgets | Under 0.03 USD | 20 |
| Data residency | Where prompts and outputs are processed and stored | Privacy officer | Australia only | 15 |
| Vendor risk | Lock-in, deprecation notice, outage history, contract terms | [AI risk register](ai-risk-register.md), R5 and R7 | n/a | 10 |
| Integration effort | Engineering days to reach pilot | Engineering lead | n/a | 10 |
| **Total** | n/a | n/a | n/a | **100** |

## 6. Scoring guide

| Score | Meaning |
|---|---|
| 5 | Beats the requirement with a wide margin |
| 4 | Meets the requirement with some margin |
| 3 | Meets the requirement, little or no margin |
| 2 | Misses the requirement narrowly |
| 1 | Misses the requirement clearly |

## 7. Evidence

All 3 options ran the same golden set with prompt version offer-draft-v4. Model A figures match the results log in the [eval plan](eval-plan.md).

| Criterion | Model A | Model B | Model C |
|---|---|---|---|
| Quality, correctness | 92% | 86% | 88% |
| Latency, p95 | 4.8 s | 2.1 s | 5.6 s |
| Cost per draft | 0.027 USD | 0.006 USD | 0.041 USD, including hosting at 4,000 drafts a month |
| Data residency | Processed in Australia, 30-day provider log retention | Processed in Australia, 30-day provider log retention | Stays inside the LoyaltyOS account in Australia |
| Vendor risk | Single provider, 12 months notice before a version is retired | Single provider, 12 months notice before a version is retired | No provider lock-in, team owns patching and upgrades |
| Integration effort | 0 days, already integrated | 2 days | 15 days |
| Hard gates | Pass | Fail: quality below 90% | Fail: quality below 90%, cost over 0.03 USD |

## 8. Scores

Weighted score = score x weight. The maximum total is 500.

| Criterion | Weight | Model A score | Model A weighted | Model B score | Model B weighted | Model C score | Model C weighted |
|---|---|---|---|---|---|---|---|
| Quality | 30 | 4 | 120 | 2 | 60 | 2 | 60 |
| Latency | 15 | 4 | 60 | 5 | 75 | 3 | 45 |
| Cost per request | 20 | 3 | 60 | 5 | 100 | 1 | 20 |
| Data residency | 15 | 4 | 60 | 4 | 60 | 5 | 75 |
| Vendor risk | 10 | 3 | 30 | 3 | 30 | 4 | 40 |
| Integration effort | 10 | 5 | 50 | 5 | 50 | 2 | 20 |
| **Total** | **100** | n/a | **380** | n/a | **375** | n/a | **260** |

Model B is only 5 points behind Model A on the total, but it fails the quality gate. This is why gates come before scores.

## 9. Decision

| Field | Entry |
|---|---|
| Chosen option | Model A, pinned version |
| Main reason | The only option that passes every hard gate |
| Trade-off accepted | Cost per draft is 0.027 USD against a 0.03 USD limit. Margin is thin |
| Rejected: Model B | Quality 86% against a 90% bar. Fastest and cheapest, so worth a re-test |
| Rejected: Model C | Quality 88% and cost 0.041 USD per draft at this volume. Best on residency |
| Fallback if Model A is unavailable | Manual offer form, as set out in the PRD failure and fallback table |

Review triggers:

| Trigger | Action |
|---|---|
| Provider announces retirement of the pinned version | Re-run this record with the replacement version |
| Cost per draft goes 20% over budget | Re-test Model B on simple requests only |
| Monthly volume passes 20,000 drafts | Re-cost Model C, because fixed hosting cost spreads over more drafts |
| A new model is released by any shortlisted provider | Run it on the golden set and add a column |
| Data residency rules change | Re-check every option against the new gate |

## 10. Sign-off

| Role | Name | Date |
|---|---|---|
| Product | Product lead, Loyalty | 2026-11-18 |
| Engineering | Engineering lead | 2026-11-18 |
| Privacy | Privacy officer | 2026-11-18 |
| Finance | Finance partner | 2026-11-18 |

## How to fill this in

1. Copy the hard gates from your PRD budgets and eval plan. Do not invent new bars here.
2. Set the weights with engineering and risk before testing.
3. Run every option on the same test set, with the same prompt version.
4. Fill the evidence table with measured numbers, then score.
5. Record why each rejected option lost. The next review starts from those reasons.
