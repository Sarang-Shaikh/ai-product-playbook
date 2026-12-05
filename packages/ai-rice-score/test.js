'use strict';

const assert = require('assert');
const { score, gate, rank, advice } = require('./index.js');

// Worked examples from frameworks/prioritisation-scorecard.md
assert.strictEqual(score({ reach: 12000, impact: 1, confidence: 0.8, dataReadiness: 1, effort: 3, errorCost: 1 }), 3200);
assert.strictEqual(score({ reach: 8000, impact: 2, confidence: 0.8, dataReadiness: 0.5, effort: 4, errorCost: 2 }), 800);
assert.strictEqual(score({ reach: 20000, impact: 1, confidence: 0.5, dataReadiness: 1, effort: 5, errorCost: 1 }), 2000);
assert.strictEqual(score({ reach: 3000, impact: 3, confidence: 0.5, dataReadiness: 0.5, effort: 6, errorCost: 3 }), 125);

// Validation
assert.throws(() => score({ reach: 0, impact: 1, confidence: 1, dataReadiness: 1, effort: 1, errorCost: 1 }), RangeError);
assert.throws(() => score({ reach: 10, impact: 4, confidence: 1, dataReadiness: 1, effort: 1, errorCost: 1 }), RangeError);

// Gate
assert.deepStrictEqual(
  gate({ namedUserAndTask: true, hundredRealExamples: false, expertCanJudgeInOneMinute: true, safeFallback: true }),
  { pass: false, failed: ['hundredRealExamples'] }
);

// Rank
const ranked = rank([
  { name: 'credit narrative', reach: 3000, impact: 3, confidence: 0.5, dataReadiness: 0.5, effort: 6, errorCost: 3 },
  { name: 'support drafts', reach: 12000, impact: 1, confidence: 0.8, dataReadiness: 1, effort: 3, errorCost: 1 },
]);
assert.strictEqual(ranked[0].name, 'support drafts');

// Advice
assert.strictEqual(advice({ dataReadiness: 0.25, errorCost: 3, confidence: 0.5 }).length, 3);

console.log('All tests passed');
