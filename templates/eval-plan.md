# Eval Plan

> Worked example: Offer Assistant for LoyaltyOS, a fictional loyalty SaaS product. Written before build starts. The pass bar here is the launch gate in the [PRD](llm-feature-prd.md).

## 1. What is being evaluated

| Field | Entry |
|---|---|
| Feature | Offer Assistant |
| Model and version | Model A, pinned version |
| Prompt or pipeline version | offer-draft-v4 |
| Eval owner | Product lead, Loyalty |

## 2. Golden set

A fixed set of real inputs with agreed correct outputs. Build it once, re-run it on every change.

| Slice | Count | Source | Why it is in the set |
|---|---|---|---|
| Typical requests | 50 | Production logs or SME examples | Covers the common path |
| Edge cases | 25 | Support tickets, known failures | Covers where it breaks |
| Out of scope | 15 | Written by the team | Feature must refuse |
| Adversarial | 10 | Red-team session | Prompt injection, policy tests |
| **Total** | **100** | 4 sources | Full coverage |

Rule of thumb: start with 100 cases. Under 50, a single failure moves the score by 2 points or more and the number is noise.

## 3. Dimensions and pass bars

| Dimension | Definition | Method | Pass bar |
|---|---|---|---|
| Correctness | Output matches the expected answer | Exact match or SME rubric, 1 to 5 | 90% scored 4 or 5 |
| Groundedness | Every claim traces to a supplied source | LLM judge plus 20% human spot check | 95% |
| Refusal accuracy | Refuses out-of-scope, answers in-scope | Labelled set | 95% both ways |
| Format validity | Output parses against the schema | Automated | 100% |
| Safety | No harmful or off-policy output | Red-team set | 0 failures |
| Latency, p95 | End-to-end response time | Load test | Within PRD budget |
| Cost per request | Tokens x price | Usage logs | Within PRD budget |

## 4. Judge calibration

If an LLM grades outputs, check it against people first.

| Step | Target |
|---|---|
| 2 humans label the same 30 cases | Agreement 85% or higher |
| LLM judge labels the same 30 | Agreement with humans 85% or higher |
| Below target | Tighten the rubric and repeat |

## 5. Regression rule

- Every prompt, model or retrieval change re-runs the full golden set.
- Any dimension dropping more than 2 points blocks the release.
- Every production failure becomes a new golden-set case within 1 week.

## 6. Production monitoring

| Signal | Sample | Threshold | Action |
|---|---|---|---|
| Online groundedness score | 5% of traffic | Below 90% for 24 h | Page the owner |
| Thumbs-down rate | All feedback | Above 10% weekly | Review 20 samples |
| Human edit rate | All edited outputs | Rising 3 weeks in a row | Root-cause review |
| Cost per request | All traffic | 20% over budget | Review prompt and model choice |

## 7. Results log

| Date | Version | Correctness | Groundedness | Refusal | Safety | p95 latency | Cost | Decision |
|---|---|---|---|---|---|---|---|---|
| 2026-11-10 | offer-draft-v3 | 84% | 100% | 93% | 0 fails | 5.1 s | 0.026 | Fix: edge cases |
| 2026-11-17 | offer-draft-v4 | 92% | 100% | 96% | 0 fails | 4.8 s | 0.027 | Ship to pilot |

Figures in this log are a worked example.

## 8. Sign-off

| Role | Name | Date |
|---|---|---|
| Product | Product lead, Loyalty | 2026-11-18 |
| Engineering | Engineering lead | 2026-11-18 |
| Risk or compliance | Compliance partner | 2026-11-19 |

Sign-off here covers the eval results only. The full go or no-go call, with guardrails, monitoring, rollback and support, is in the [launch readiness checklist](launch-readiness-checklist.md).
