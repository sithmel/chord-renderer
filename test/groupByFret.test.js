//@ts-check
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { groupByFret } from '../lib/isChordDoable.js';

describe('groupByFret', () => {
  test('should return empty array for empty chord', () => {
    /** @type {Array<import("svguitar").Finger>} */
    const chord = [];
    assert.deepEqual(groupByFret(chord), []);
  });

  test('should ignore muted entries', () => {
    /** @type {Array<import("svguitar").Finger>} */
    const chord = [
      [2, 'x'],
      [6, 'x'],
    ];
    assert.deepEqual(groupByFret(chord), []);
  });

  test('should ignore null entries', () => {
    /** @type {Array<import("svguitar").Finger | null>} */
    const chord = [
      null,
      [1, 3],
      null,
      [3, 3],
    ];
    assert.deepEqual(groupByFret(chord), [[3, [1, 3]]]);
  });

  test('should group strings played on the same fret', () => {
    /** @type {Array<import("svguitar").Finger>} */
    const chord = [[1, 3], [2, 3], [3, 3], [4, 3]];
    assert.deepEqual(groupByFret(chord), [[3, [1, 2, 3, 4]]]);
  });

  test('should order groups by ascending fret', () => {
    /** @type {Array<import("svguitar").Finger>} */
    const chord = [[4, 5], [2, 1], [6, 3], [3, 5], [1, 1], [5, 3]];
    assert.deepEqual(groupByFret(chord), [
      [1, [1, 2]],
      [3, [5, 6]],
      [5, [3, 4]],
    ]);
  });

  test('should sort guitar strings individually within each group', () => {
    /** @type {Array<import("svguitar").Finger>} */
    const chord = [
      [6, 3],
      [1, 3],
      [4, 3],
      [2, 3],
    ];
    assert.deepEqual(groupByFret(chord), [[3, [1, 2, 4, 6]]]);
  });

  test('should handle mixed muted, options entries', () => {
    /** @type {Array<import("svguitar").Finger>} */
    const chord = [
      [1, 3, { text: '1', color: 'red' }],
      [2, 0],
      [3, 'x'],
      [4, 5],
      [5, 3],
      [6, 5, 'barre'],
    ];
    assert.deepEqual(groupByFret(chord), [
      [0, [2]],
      [3, [1, 5]],
      [5, [4, 6]],
    ]);
  });

  test('should not mutate the input chord', () => {
    /** @type {Array<import("svguitar").Finger>} */
    const chord = [[6, 5], [1, 3], [2, 3], [4, 5]];
    const copy = chord.map(finger => finger ? [...finger] : null);
    const result = groupByFret(chord);
    assert.deepEqual(chord, copy);
    assert.deepEqual(result, [[3, [1, 2]], [5, [4, 6]]]);
  });
});
