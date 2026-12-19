// run with: npm test
const test = require('node:test');
const assert = require('node:assert');
const { getAdvice } = require('../advice');

test('cold weather', () => {
  assert.strictEqual(getAdvice(30, 0), 'Wear a winter coat');
});

test('jacket weather with rain', () => {
  assert.strictEqual(getAdvice(50, 70), 'Wear a jacket and bring an umbrella');
});

test('warm weather', () => {
  assert.strictEqual(getAdvice(75, 10), 'Wear a T-shirt');
});
