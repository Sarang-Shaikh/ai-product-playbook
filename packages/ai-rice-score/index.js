'use strict';

/**
 * AI-adjusted RICE score.
 * score = (reach * impact * confidence * dataReadiness) / (effort * errorCost)
 * See frameworks/prioritisation-scorecard.md in this repository.
 */

const IMPACT = [0.25, 0.5, 1, 2, 3];
const CONFIDENCE = [0.5, 0.8, 1];
const DATA_READINESS = [0.25, 0.5, 1];
const ERROR_COST = [1, 2, 3];

function assertOneOf(name, value, allowed) {
  if (!allowed.includes(value)) {
    throw new RangeError(name + ' must be one of ' + allowed.join(', ') + '. Received ' + value);
  }
}

function score(idea) {
  const { reach, impact, confidence, dataReadiness, effort, errorCost } = idea;
  if (!(reach > 0)) throw new RangeError('reach must be greater than 0');
  if (!(effort > 0)) throw new RangeError('effort must be greater than 0');
  assertOneOf('impact', impact, IMPACT);
  assertOneOf('confidence', confidence, CONFIDENCE);
  assertOneOf('dataReadiness', dataReadiness, DATA_READINESS);
  assertOneOf('errorCost', errorCost, ERROR_COST);
  return (reach * impact * confidence * dataReadiness) / (effort * errorCost);
}

function gate(answers) {
  const questions = ['namedUserAndTask', 'hundredRealExamples', 'expertCanJudgeInOneMinute', 'safeFallback'];
  const failed = questions.filter((q) => answers[q] !== true);
  return { pass: failed.length === 0, failed };
}

function rank(ideas) {
  return ideas
    .map((idea) => Object.assign({}, idea, { score: score(idea) }))
    .sort((a, b) => b.score - a.score);
}

function advice(idea) {
  const notes = [];
  if (idea.dataReadiness === 0.25) notes.push('Fund the data work first, then re-score.');
  if (idea.errorCost === 3) notes.push('Human in the loop is mandatory. Add to the risk register.');
  if (idea.confidence === 0.5) notes.push('Run a 1-week prototype before committing effort.');
  return notes;
}

module.exports = { score, gate, rank, advice, IMPACT, CONFIDENCE, DATA_READINESS, ERROR_COST };
