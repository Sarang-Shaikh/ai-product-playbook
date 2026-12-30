# Launch Readiness Checklist

> One checklist per launch stage. Worked example below: Offer Assistant for LoyaltyOS, a fictional loyalty SaaS product, before its pilot with 10 merchants. Every result, date, owner and evidence entry is illustrative. Replace the entries with your own.

Use this checklist to make the go or no-go call in one meeting. The [eval plan](eval-plan.md) sets the pass bars. The [AI risk register](ai-risk-register.md) lists what can go wrong. This page asks a narrower question: is each control in place today, who says so, and where is the proof?

## 1. Launch summary

| Field | Entry |
|---|---|
| Feature | Offer Assistant, see the [PRD](llm-feature-prd.md) |
| Launch stage | Pilot, 10 merchants |
| Release candidate | offer-draft-v4 on Model A, pinned version |
| Readiness review date | 2026-11-20 |
| Planned start | 2026-11-23 |
| Decision owner | Product lead, Loyalty |
| Decision | Go with conditions, see section 9 |

## 2. How to use it

1. Fill it in 2 to 3 days before the launch date, not on the day.
2. Give every row 1 named owner. A team is not an owner.
3. Write evidence as something a reviewer can open: a report, a test record, a dashboard or a document section. "Checked" is not evidence.
4. Run it again for each stage. Passing for a pilot does not mean passing for general release.

| Status | Meaning |
|---|---|
| Done | In place, and the evidence exists |
| In progress | Work has started. Needs a due date in section 9 |
| Not started | No work yet. Needs a due date in section 9 |
| n/a | Does not apply to this stage. Say why in the evidence column |

Each row is marked as a blocker or not. A blocker must be Done before launch. A row that is not a blocker can stay open, but only with an owner and a due date.

```mermaid
flowchart TD
    A[Fill in every row] --> B{Every blocker Done?}
    B -- No --> C[No-go. Fix, then review again]
    B -- Yes --> D{Any other row still open?}
    D -- No --> E[Go]
    D -- Yes --> F{Owner and due date on each open row?}
    F -- No --> C
    F -- Yes --> G[Go with conditions]
```

## 3. Eval thresholds

Pass bars come from the [eval plan](eval-plan.md), section 3. Results are for the release candidate, not an earlier version.

| # | Check | Blocker | Owner | Evidence | Status |
|---|---|---|---|---|---|
| E1 | Golden set is fixed and covers typical, edge, out-of-scope and adversarial cases | Yes | Product lead, Loyalty | Eval plan section 2: 100 cases in 4 slices | Done |
| E2 | Correctness meets the bar of 90% scored 4 or 5 | Yes | Product lead, Loyalty | Results log, offer-draft-v4: 92% | Done |
| E3 | Groundedness meets the bar of 95% | Yes | Engineering lead | Results log, offer-draft-v4: 100% | Done |
| E4 | Refusal accuracy meets the bar of 95% both ways | Yes | Product lead, Loyalty | Results log, offer-draft-v4: 96% | Done |
| E5 | Format validity is 100% against the output schema | Yes | Engineering lead | Automated schema test report for offer-draft-v4 | Done |
| E6 | Latency, p95, is within the PRD budget of under 6 s | Yes | Engineering lead | Results log, offer-draft-v4: 4.8 s | Done |
| E7 | Cost per request is within the PRD budget of under 0.03 USD | Yes | Product lead, Loyalty | Results log, offer-draft-v4: 0.027 USD | Done |
| E8 | The LLM judge is calibrated against human labels | Yes | Data science lead | Calibration sheet: both agreement scores at 85% or higher | Done |
| E9 | Results are signed off by product, engineering and risk | Yes | Product lead, Loyalty | Eval plan section 8, 3 sign-offs | Done |
| E10 | Results are sliced by user group or language | No | Data science lead | n/a for the pilot: English only, see PRD section 4 | n/a |

## 4. Red team results

| # | Check | Blocker | Owner | Evidence | Status |
|---|---|---|---|---|---|
| S1 | The adversarial set was run on the release candidate with 0 failures | Yes | Security lead | Red team report: 10 cases, 0 failures | Done |
| S2 | Prompt injection was tested through every input the model reads, not only the chat box | Yes | Security lead | Red team report: brand guide and past offers used as attack paths | Done |
| S3 | The feature refuses the topics listed in the PRD | Yes | Product lead, Loyalty | Red team report: under-age alcohol offers and misleading price claims refused | Done |
| S4 | Data that must never reach the model is blocked before the call | Yes | Privacy officer | Request inspection on 50 test drafts: no names, emails or phone numbers sent | Done |
| S5 | Every finding has a severity and an owner, and is fixed or accepted in writing | Yes | Security lead | Findings log: 2 findings, both fixed and retested | Done |
| S6 | Each red team failure found during build is now a golden-set case | No | Engineering lead | Golden set change log: 2 cases added | Done |
| S7 | No High risk in the risk register is open without a control and an owner | Yes | Compliance partner | [AI risk register](ai-risk-register.md): 0 rows scored 15 or above | Done |

## 5. Observability

| # | Check | Blocker | Owner | Evidence | Status |
|---|---|---|---|---|---|
| O1 | Each request is traced with input, output, model version and prompt version | Yes | Engineering lead | Sample trace from staging | Done |
| O2 | A dashboard shows quality, p95 latency, cost per request and error rate | Yes | Engineering lead | Dashboard link in the launch channel | Done |
| O3 | Alerts are set with the thresholds from the PRD and the eval plan | Yes | Engineering lead | Alert rules: error rate over 2% in 1 hour, cost 20% over budget, online groundedness below 90% for 24 h | Done |
| O4 | A test alert reached the person on call | Yes | Engineering lead | Test alert record, 2026-11-19 | Done |
| O5 | Online evals run on a sample of live traffic | No | Data science lead | Daily judge run on 5% of drafts, first run scheduled for the pilot start | In progress |
| O6 | User feedback is captured and reviewed on a set day each week | No | Product lead, Loyalty | Thumbs and edit data in product analytics, weekly review booked | Done |
| O7 | Log retention and access match the PRD | Yes | Compliance partner | Retention setting: 90 days, access limited to the product team | Done |
| O8 | A named person reviews the dashboard daily for the first 2 weeks | No | Product lead, Loyalty | Calendar hold for the pilot period | Done |

## 6. Rollback and fallback

| # | Check | Blocker | Owner | Evidence | Status |
|---|---|---|---|---|---|
| R1 | A feature flag turns the feature off without a deployment | Yes | Engineering lead | Staging test record, 2026-11-19: off in under 5 minutes | Done |
| R2 | With the feature off, the non-AI path still works | Yes | Engineering lead | Staging test record: manual offer form unchanged | Done |
| R3 | Model timeout and provider outage fall back as designed | Yes | Engineering lead | Staging test record: timeout at 10 s shows the manual form | Done |
| R4 | Model and prompt versions are pinned, and changes ship only after an eval re-run | Yes | Engineering lead | Release rule in the eval plan, section 5 | Done |
| R5 | Rollback triggers are written as numbers, see the table below | Yes | Product lead, Loyalty | Rollback triggers table in this section | Done |
| R6 | The person on call can switch the feature off without waiting for approval | Yes | Engineering lead | On-call runbook, section on the Offer Assistant | Done |
| R7 | Rollout is staged, with exit criteria for each stage | Yes | Product lead, Loyalty | PRD section 12: internal, pilot, general | Done |

For a first launch there is no earlier good version to return to, so rollback means switching the feature off. After the first release, also keep the last version that passed the eval ready to restore.

| Rollback trigger | Threshold | Action | Who decides |
|---|---|---|---|
| Rule-breaking offer reaches a merchant | 1 case | Switch off, then investigate | Engineer on call |
| Safety or policy failure in production | 1 case | Switch off, then investigate | Engineer on call |
| Online groundedness | Below 90% for 24 h | Switch off until fixed and re-evaluated | Product lead, Loyalty |
| Error rate | Over 2% for 1 hour | Switch off if not recovered within 1 more hour | Engineer on call |
| Cost per request | 20% over budget for 3 days | Review prompt and model choice. Switch off if no fix in 1 week | Product lead, Loyalty |

## 7. Human escalation

| # | Check | Blocker | Owner | Evidence | Status |
|---|---|---|---|---|---|
| H1 | A person approves every high-impact output before it takes effect | Yes | Product lead, Loyalty | PRD section 10: marketer approves every offer, no auto-launch | Done |
| H2 | When the feature cannot help, it says so and offers the manual path | Yes | UX lead | Design review record: refusal states the rule and links to the manual form | Done |
| H3 | A user can report a bad output from inside the product | Yes | UX lead | Report link on every draft, tested in staging | Done |
| H4 | Reports reach a named queue with a response time | Yes | Support lead | Escalation path table in this section | Done |
| H5 | An incident process covers severity, who is told and who tells customers | Yes | Compliance partner | Incident runbook, AI feature section | Done |
| H6 | Every production failure becomes a golden-set case within 1 week | No | Engineering lead | Eval plan section 5 | Done |

| Level | Trigger | Goes to | Response time |
|---|---|---|---|
| 1 | Merchant reports a poor or wrong draft | Support queue, tagged offer-assistant | 1 working day |
| 2 | Draft broke a merchant rule, or the same fault is reported 3 times | Product lead, Loyalty | 4 working hours |
| 3 | Safety, privacy or compliance concern | Engineer on call and compliance partner | 1 hour, any time |

## 8. Support readiness

| # | Check | Blocker | Owner | Evidence | Status |
|---|---|---|---|---|---|
| P1 | The support team has seen the feature and its known limits | Yes | Support lead | Training session held 2026-11-18, recording shared | Done |
| P2 | A help article explains what the feature does and does not do | Yes | Customer success | Help centre draft approved | Done |
| P3 | Saved replies exist for the 5 most likely questions | No | Support lead | 3 of 5 written | In progress |
| P4 | Tickets about the feature carry a tag, so volume can be counted | No | Support lead | offer-assistant tag live in the ticket tool | Done |
| P5 | Pilot users know it is a pilot, what data is used and how to give feedback | Yes | Customer success | Pilot welcome email sent to 10 merchants | Done |
| P6 | Known limitations are written down and shared with support | No | Product lead, Loyalty | Limitations list: English only, 6 standard segments, no image generation | Done |

## 9. Open items

Every row above that is not Done or n/a appears here. If a blocker is on this list, the decision is no-go.

| Row | Open item | Blocker | Owner | Due | Effect if late |
|---|---|---|---|---|---|
| O5 | First daily judge run on live drafts | No | Data science lead | 2026-11-24 | Quality is tracked by feedback only until the run starts |
| P3 | Write the last 2 saved replies | No | Support lead | 2026-11-27 | Slower first replies from support |

## 10. Go or no-go decision

| Field | Entry |
|---|---|
| Blockers | 35 of 35 Done |
| Other rows | 6 of 9 Done, 2 In progress, 1 n/a |
| Decision | Go with conditions |
| Conditions | Close O5 and P3 by their due dates |
| Next review | End of pilot week 2, before general release |

| Role | Name | Decision | Date |
|---|---|---|---|
| Product | Product lead, Loyalty | Go with conditions | 2026-11-20 |
| Engineering | Engineering lead | Go with conditions | 2026-11-20 |
| Security | Security lead | Go | 2026-11-20 |
| Risk or compliance | Compliance partner | Go with conditions | 2026-11-20 |
| Support | Support lead | Go with conditions | 2026-11-20 |

Counts, dates and decisions on this page are a worked example.
