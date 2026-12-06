# AGENTS.md

Instructions for AI coding agents working in this repository, such as Claude Code, GitHub Copilot and Cursor. Human contributors can read it as a short summary of the house rules.

## What this repository is

Templates and frameworks for AI product work: an LLM feature PRD, an eval plan, an AI risk register and a prioritisation scorecard, plus the `ai-rice-score` npm package that implements the scorecard.

## Structure

| Path | Contents |
|---|---|
| `CONTRIBUTING.md` | 1 file |
| `README.md` | 1 file |
| `frameworks/` | 1 files |
| `packages/` | 4 files |
| `templates/` | 3 files |

## Rules

1. Keep every table cell filled. Write n/a where a value does not apply.
2. Use illustrative data only. Never add client, employer or personal data.
3. Do not change a figure, metric or date in existing content unless the task asks for it. These describe real work.
4. Prefer a number to an adjective, and say when a figure is illustrative.
5. Write plain English in short sentences, with Australian and British spelling.
6. Draw diagrams in Mermaid so they render on GitHub.
7. Use relative links for files inside this repository.
8. Do not use em dashes.

## Automated checks

| Workflow | Passes when |
|---|---|
| Docs check | No blank table cells, no unbalanced code fences, no unfinished markers, no broken relative links |
| Test ai-rice-score | `node test.js` passes in `packages/ai-rice-score` on Node 18, 20 and 22 |
| Link check | Every external and relative link in a markdown file resolves |

Run through these rules yourself before you finish. A pull request with a failing check will not be merged.

## How to propose a change

Create a branch, make the change, and open a pull request that links an issue. The pull request template lists the checks. See [CONTRIBUTING.md](CONTRIBUTING.md).

## What not to do

- Do not commit secrets, tokens or credentials.
- Do not add dependencies or build tooling. This is a documentation repository.
- Do not rewrite files you were not asked to change.
