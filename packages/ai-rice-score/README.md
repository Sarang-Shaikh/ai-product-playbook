# @sarang-shaikh/ai-rice-score

AI-adjusted RICE scoring for prioritising AI and LLM feature ideas. Implements the [prioritisation scorecard](../../frameworks/prioritisation-scorecard.md) in this repository. Zero dependencies.

## Formula

**score = (reach x impact x confidence x dataReadiness) / (effort x errorCost)**

| Factor | Allowed values |
|---|---|
| reach | Any number above 0 (users or transactions per quarter) |
| impact | 0.25, 0.5, 1, 2, 3 |
| confidence | 0.5, 0.8, 1 |
| dataReadiness | 0.25, 0.5, 1 |
| effort | Any number above 0 (person-months) |
| errorCost | 1, 2, 3 |

## Install

Published to GitHub Packages.

    npm install @sarang-shaikh/ai-rice-score --registry=https://npm.pkg.github.com

## Use

    const { score, rank, gate, advice } = require('@sarang-shaikh/ai-rice-score');

    score({ reach: 12000, impact: 1, confidence: 0.8, dataReadiness: 1, effort: 3, errorCost: 1 });
    // 3200

    gate({ namedUserAndTask: true, hundredRealExamples: false, expertCanJudgeInOneMinute: true, safeFallback: true });
    // { pass: false, failed: ['hundredRealExamples'] }

    advice({ dataReadiness: 0.25, errorCost: 3, confidence: 0.5 });
    // 3 notes: fund data first, human in the loop, prototype first

## API

| Function | Input | Returns |
|---|---|---|
| score(idea) | 6 factors | Number |
| rank(ideas) | Array of ideas | Ideas with score, highest first |
| gate(answers) | 4 yes or no answers | pass flag and the failed questions |
| advice(idea) | 1 idea | Array of next-step notes |

## Test

    node test.js

The 4 worked examples in the scorecard (3,200, 800, 2,000 and 125) are the test cases.
