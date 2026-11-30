import test from 'node:test';
import assert from 'node:assert/strict';

const quests = [
  { xp: 20, done: false },
  { xp: 10, done: false },
];
const calculate = items => ({ completed: items.filter(x => x.done).length, xp: items.filter(x => x.done).reduce((sum, x) => sum + x.xp, 0) });
test('quest progress starts empty and counts only completed quest XP', () => {
  assert.deepEqual(calculate(quests), { completed: 0, xp: 0 });
  assert.deepEqual(calculate([{ xp: 20, done: true }, { xp: 10, done: false }]), { completed: 1, xp: 20 });
});
