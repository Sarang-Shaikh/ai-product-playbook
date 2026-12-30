# :robot: AI Product Playbook

[![Docs check](https://github.com/Sarang-Shaikh/ai-product-playbook/actions/workflows/docs-check.yml/badge.svg)](https://github.com/Sarang-Shaikh/ai-product-playbook/actions/workflows/docs-check.yml)
![Status](https://img.shields.io/badge/status-active-0F766E?style=flat-square)
![Templates](https://img.shields.io/badge/templates-5-2563EB?style=flat-square)
![Use](https://img.shields.io/badge/use-free%20to%20adapt-475569?style=flat-square)

Working templates for product managers and business analysts who ship AI and LLM features. Each one is short, opinionated and filled with a worked example for a fictional product, so you can see what good looks like before replacing it with your own.

## Why this exists

Most AI features fail in the gap between a demo and a product. The demo works on 5 examples. The product has to work on 5,000, with a cost per call, a latency budget and a plan for when the model is wrong. These templates force those questions early.

## Contents

| File | Use it when | Time to fill |
|---|---|---|
| :page_facing_up: [LLM feature PRD](templates/llm-feature-prd.md) | You are scoping a new AI feature | 60 to 90 min |
| :test_tube: [Eval plan](templates/eval-plan.md) | You need a pass or fail bar before launch | 45 min |
| :shield: [AI risk register](templates/ai-risk-register.md) | You need to show what can go wrong and who owns it | 30 min |
| :white_check_mark: [Launch readiness checklist](templates/launch-readiness-checklist.md) | You need a go or no-go call with an owner and evidence for each check | 30 min |
| :abacus: [Prioritisation scorecard](frameworks/prioritisation-scorecard.md) | You have more AI ideas than capacity | 20 min per idea |

## Principles

1. **Deterministic first.** If a rule or a calculation can do it, do not use a model. Keep the LLM for language.
2. **No eval, no launch.** A feature without a written pass bar is a demo.
3. **Cost and latency are requirements.** Write the budget per request next to the user story.
4. **Design the failure path.** Every AI output needs a fallback: retry, hand off to a human, or say it does not know.
5. **Grounded or flagged.** Answers either cite a source the user can check or are marked as unverified.

## How to use

1. Copy the template you need into your own repo or doc tool.
2. Replace the worked example with your own entries. An empty cell is an open risk, so write TBD and an owner.
3. Review the eval plan with engineering before any build starts.

## Related

- [ba-systems-toolkit](https://github.com/Sarang-Shaikh/ba-systems-toolkit): 9 eval resources (eval sets, test cases, judge rubrics, RAG and agent evals, red team checklist) plus requirements, integration, automation and UAT templates
- [case-studies](https://github.com/Sarang-Shaikh/case-studies): where these ideas were applied

## Author

[Sarang Shaikh](https://github.com/Sarang-Shaikh), AI/ML Product Lead and Technical Business and Systems Analyst, Sydney.
