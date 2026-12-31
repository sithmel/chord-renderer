//@ts-check

/**
 * Group fretted strings by fret, ordered by ascending fret.
 * Guitar string numbers within each group are sorted ascending.
 * Muted ('x') and null entries are ignored.
 *
 * @param {Array<import("svguitar").Finger>} chord
 * @returns {Array<[number, Array<number>]>}
 */
export function groupByFret(chord) {
  /** @type {Map<number, Array<number>>} */
  const groups = new Map();
  for (const finger of chord) {
    if (!finger) continue;
    const fret = (finger[1]);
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
 * This function returns true if a chord is doable
 * @param {Array<import("svguitar").Finger>} chord
 * @return {boolean}
 */
export default function isChordDoable(chord) {
  // Step 1: return positions grouped by fret, ordered by ascending fret.
  const positions = groupByFret(chord);

  if (positions.length === 0) {
    return true;
  }

  // Step 2: Rule 1 - Check fret span (≤ 5 frets)
  const frettedPositions = positions
    .map(([fret, _]) => fret)
    .filter((f) => f > 0);

  if (frettedPositions[frettedPositions.length - 1] - frettedPositions[0] > 4) {
    return false;
  }

  // Step 3: check fingers available (≤ 4 fingers)
  // Cycle through the positions and check if I can use a barre or not.
  // Count the number of fingers used and check if it's ≤ 4.

  const usedStrings = new Set();
  let fingersAvailable = 4;

  for (const [fret, strings] of positions) {
    // step 3.1
    // If the fret is > 0 I need to check if I can use the barre':
    // pick the upmost string used and check if all the strings underneath are not in the usedStrings map.
    // If that's the case, I can use the barre and I will decrement the fingersAvailable counter by 1.
    // otherwise I will decrease the fingersAvailable counter by 1 for each string used.
    if (fret > 0) {
      let canUseBarre = true;

      for (let string = strings[strings.length - 1]; string >= 1; string--) {
        if (usedStrings.has(string)) {
          canUseBarre = false;
          break;
        }
      }
      if (canUseBarre) {
        fingersAvailable--;
      } else {
        fingersAvailable -= strings.length;
      }
    }
    
    // step 3.2: Cycle to the positions add the string to the map
    for (const string of strings) {
      usedStrings.add(string);
    }
  }

  if (fingersAvailable < 0) {
    return false;
  }

  return true;
}