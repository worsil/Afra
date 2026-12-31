import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addSavedWish,
  computeCountdownParts,
  CONFETTI_PALETTE,
  createConfettiBurst,
  formatWishTimestamp,
  getNextNewYearTarget,
  getNextPraiseIndex,
  MAX_WISH_LENGTH,
  removeSavedWish,
  validateWishText,
} from './newYear';

test('getNextNewYearTarget returns Jan 1 00:00 of next year on Dec 31', () => {
  const eve = new Date(2026, 11, 31, 23, 59, 40);
  const target = getNextNewYearTarget(eve);
  assert.equal(target.getFullYear(), 2027);
  assert.equal(target.getMonth(), 0);
  assert.equal(target.getDate(), 1);
  assert.equal(target.getHours(), 0);
  assert.equal(target.getMinutes(), 0);
  assert.equal(target.getSeconds(), 0);
});

test('getNextNewYearTarget stays on current Jan 1 during early January window', () => {
  const jan1 = new Date(2027, 0, 1, 0, 15, 0);
  const target = getNextNewYearTarget(jan1);
  assert.equal(target.getFullYear(), 2027);
  assert.equal(target.getMonth(), 0);
  assert.equal(target.getDate(), 1);
});

test('computeCountdownParts pads values and clamps past midnight cleanly', () => {
  const target = new Date(2027, 0, 1, 0, 0, 0);
  const before = new Date(2026, 11, 31, 22, 54, 51);
  const partsBefore = computeCountdownParts(before, target);
  assert.equal(partsBefore.days, '00');
  assert.equal(partsBefore.hours, '01');
  assert.equal(partsBefore.minutes, '05');
  assert.equal(partsBefore.seconds, '09');
  assert.equal(partsBefore.isReached, false);

  const after = new Date(2027, 0, 1, 0, 0, 12);
  const partsAfter = computeCountdownParts(after, target);
  assert.equal(partsAfter.days, '00');
  assert.equal(partsAfter.hours, '00');
  assert.equal(partsAfter.minutes, '00');
  assert.equal(partsAfter.seconds, '00');
  assert.equal(partsAfter.totalMs, 0);
  assert.equal(partsAfter.isReached, true);
});

test('createConfettiBurst produces deterministic valid purple-blue particles', () => {
  let seed = 0.25;
  const deterministicRng = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const validColors = new Set(CONFETTI_PALETTE.map((c) => c.base));
  const burst = createConfettiBurst(500, 400, 40, -Math.PI / 2, Math.PI / 2, 4, 12, deterministicRng);
  assert.equal(burst.length, 40);
  for (const p of burst) {
    assert.equal(p.x, 500);
    assert.equal(p.y, 400);
    assert.ok(p.maxLife > 0);
    assert.ok(validColors.has(p.color));
  }
});

test('getNextPraiseIndex wraps safely around non-empty and empty decks', () => {
  assert.equal(getNextPraiseIndex(0, 6), 1);
  assert.equal(getNextPraiseIndex(5, 6), 0);
  assert.equal(getNextPraiseIndex(-2, 4), 1);
  assert.equal(getNextPraiseIndex(3, 0), 0);
});

test('validateWishText rejects empty or overly long text and trims valid input', () => {
  const emptyRes = validateWishText('   ');
  assert.equal(emptyRes.ok, false);

  const longRes = validateWishText('a'.repeat(MAX_WISH_LENGTH + 5));
  assert.equal(longRes.ok, false);

  const validRes = validateWishText('  Yeni yılda   hep gülelim  ');
  assert.equal(validRes.ok, true);
  if (validRes.ok) {
    assert.equal(validRes.text, 'Yeni yılda hep gülelim');
  }
});

test('addSavedWish and removeSavedWish update wish lists immutably', () => {
  const initial = [{id: '1', text: 'Sağlık ve huzur', createdAt: '31 Ara · 23:50'}];
  const added = addSavedWish(initial, 'Güzel yolculuklar', '2', '31 Ara · 23:59');
  assert.equal(initial.length, 1);
  assert.equal(added.length, 2);
  assert.equal(added[0].id, '2');

  const removed = removeSavedWish(added, '1');
  assert.equal(removed.length, 1);
  assert.equal(removed[0].id, '2');
});

test('formatWishTimestamp outputs Turkish month abbreviation and padded clock', () => {
  const stamp = formatWishTimestamp(new Date(2027, 0, 1, 0, 5));
  assert.equal(stamp, '1 Oca · 00:05');
});
