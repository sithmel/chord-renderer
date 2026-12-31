//@ts-check

/**
 * Group strings by fret, ordered by ascending fret.
 * Guitar string numbers within each group are sorted ascending.
 * Muted ('x') and null entries are ignored; open strings (0) are kept in group 0.
 *
 * @param {Array<import("svguitar").Finger | null>} chord
 * @returns {Array<[number, Array<number>]>}
 */
export function groupByFret(chord) {
  /** @type {Map<number, Array<number>>} */
  const groups = new Map();
  for (const finger of chord) {
    if (!finger) continue;
    const fret = finger[1];
    if (typeof fret !== 'number') continue;
    let strings = groups.get(fret);
    if (!strings) {
      strings = [];
      groups.set(fret, strings);
    }
    strings.push(finger[0]);
  }

  return [...groups.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([fret, strings]) => /** @type {[number, Array<number>]} */ ([
      fret,
      strings.sort((a, b) => a - b),
    ]));
}

/**
 * This function returns true if a chord is doable.
 * A barre is allowed only when it covers every string from its topmost
 * (bass-most) string down to string 1, so any open or lower-fret string
 * in that range prevents using a barre.
 *
 * @param {Array<import("svguitar").Finger | null>} chord
 * @return {boolean}
 */
export default function isChordDoable(chord) {
  // Step 1: return positions grouped by fret, ordered by ascending fret.
  const positions = groupByFret(chord);

  if (positions.length <= 1) {
    return true;
  }

  // Step 2: Check fret span (< 5 frets, i.e. at most 5 consecutive frets).
  // Open strings (fret 0) do not count towards the span.
  const frettedPositions = positions
    .map(([fret]) => fret)
    .filter((f) => f > 0);

  if (frettedPositions.length > 1) {
    if (frettedPositions[frettedPositions.length - 1] - frettedPositions[0] > 4) {
      return false;
    }
  }

  // Step 3: check fingers available (≤ 4 fingers)
  // Cycle through the positions and check if I can use a barre or not.
  // Count the number of fingers used and check if it's ≤ 4.

  /** @type {Set<number>} */
  const usedStrings = new Set();
  let fingersAvailable = 4;

  for (const [fret, strings] of positions) {
    // step 3.1
    // If the fret is > 0 check if a barre can cover all strings from the topmost
    // string used down to string 1: none of those strings may already be used
    // by a lower fret (or be open, since group 0 is added below).
    // If so, one finger covers the whole group; otherwise each string needs a finger.
    if (fret > 0) {
      let canUseBarre = true;

      for (let string = strings[strings.length - 1]; string >= 1; string--) {
        if (usedStrings.has(string)) {
          canUseBarre = false;
          break;
        }
      }
      fingersAvailable -= canUseBarre ? 1 : strings.length;
      if (fingersAvailable < 0) {
        return false;
      }
    }

    // step 3.2: add all strings of this group to the used set
    for (const string of strings) {
      usedStrings.add(string);
    }
  }

  return true;
}
