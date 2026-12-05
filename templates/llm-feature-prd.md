# LLM Feature PRD

> One page per feature. Worked example below: Offer Assistant for LoyaltyOS, a fictional loyalty SaaS product. Replace the entries with your own.

## 1. Summary

| Field | Entry |
|---|---|
| Feature name | Offer Assistant |
| Owner | Product lead, Loyalty |
| Target release | Q1, pilot with 10 merchants |
| Status | In review |

**One-line problem:** Merchant marketers spend about 45 minutes writing and configuring each offer, 8 times a month, and 30% of offers go out with a targeting or wording error.

**One-line outcome:** A marketer creates a correct, on-brand offer in under 10 minutes.

## 2. User and job

| Question | Answer |
|---|---|
| Primary user | Marketing manager at a merchant with 5 to 50 stores |
| Job to be done | When I need a promotion for a slow period, I want a ready offer for the right members, so I can launch today |
| Current workaround | Copies a past offer, edits by hand, asks support to check the segment |
| Frequency | 8 offers per merchant per month |
| Cost of the workaround | 45 min each = 6 hours a month, plus 2 support tickets |

## 3. Why a model

| Step | Deterministic or LLM | Reason |
|---|---|---|
| Pick the member segment | Deterministic | Rules on visit recency and spend. Must be exact |
| Calculate offer cost and margin impact | Deterministic | Arithmetic |
| Check offer against merchant rules | Deterministic | Policy rules |
| Write offer title and message in brand voice | LLM | Language generation |
| Summarise expected result for the marketer | LLM | Narrative over calculated numbers |

## 4. Scope

| In scope | Out of scope |
|---|---|
| Draft offer copy in English | Other languages |
| Suggest 1 of 6 standard segments | Custom segment builder |
| Show cost and margin estimate | Auto-launch without approval |
| Marketer edits and approves | Image generation |

## 5. Inputs and outputs

| Item | Detail |
|---|---|
| Input sources | Merchant brand guide, past 12 months of offers, segment counts, product margins |
| Data sensitivity | Internal. No member personal data reaches the model, counts only |
| Output format | Structured JSON: title, body, segment id, start, end, terms |
| Grounding | Segment size and margin figures come from the calculation service and are shown with their source |
| Refusal behaviour | Declines offers that break merchant rules and states which rule |

## 6. Success metrics

| Metric | Baseline | Target | How measured |
|---|---|---|---|
| Time to create an offer | 45 min | Under 10 min | Product analytics, start to approve |
| Offers with an error | 30% | Under 5% | Support tickets and post-launch edits |
| Adoption | 0% | 60% of offers created with the assistant by week 8 | Product analytics |
| Draft accepted without edits | N/A | 50% | Edit distance on approve |

## 7. Quality bar

Full detail in the [eval plan](eval-plan.md).

| Dimension | Pass bar |
|---|---|
| Correct segment and terms on golden set | 90% |
| Groundedness of numbers | 100%. Numbers come from code |
| Brand voice, SME rubric 1 to 5 | 90% scored 4 or 5 |
| Rule-breaking offers produced | 0 in red-team set |

## 8. Budgets

| Budget | Limit | Notes |
|---|---|---|
| Latency, p95 | Under 6 s | Draft shown progressively |
| Cost per draft | Under 0.03 USD | 2 model calls |
| Monthly cost at target volume | Under 150 USD | 500 merchants x 8 offers x 0.03 = 120 USD |

## 9. Failure and fallback

| Failure | Detection | Fallback |
|---|---|---|
| Draft breaks a merchant rule | Rule validator | Regenerate once, then show the rule and a blank form |
| Model or API down | Timeout at 10 s | Manual offer form, unchanged |
| Segment data older than 24 h | Freshness check | Show last-updated time and a warning |

## 10. Guardrails and compliance

- Data that must never reach the model: member names, emails, phone numbers
- Topics the feature must refuse: alcohol offers to under-age segments, misleading price claims
- Logging and retention: prompts and outputs kept 90 days, access limited to the product team
- Human review points: marketer approves every offer before launch

Risks are tracked in the [AI risk register](ai-risk-register.md).

## 11. Observability

| Signal | Tool | Alert threshold |
|---|---|---|
| Traces and prompts | Langfuse | Error rate over 2% in 1 hour |
| Eval scores in production | Daily judge run on 5% of drafts | Brand voice under 85% |
| Cost and token usage | Langfuse | 20% over budget |
| User feedback | Thumbs and edit distance | Thumbs-down over 10% weekly |

## 12. Rollout

| Stage | Audience | Exit criteria |
|---|---|---|
| Internal | Product and support team | Eval pass bar met |
| Pilot | 10 merchants | Metrics hold for 2 weeks, 0 rule-breaking offers |
| General | All merchants | No open High risks |

## 13. Open questions

| Question | Owner | Due |
|---|---|---|
| Do merchants want the assistant to suggest offer timing? | Product lead | End of pilot week 2 |
| Can margin data be refreshed hourly? | Data lead | Before pilot |
| Who owns the brand guide upload? | Customer success | Before pilot |
