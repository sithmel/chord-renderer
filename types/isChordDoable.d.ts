/**
 * Group strings by fret, ordered by ascending fret.
 * Guitar string numbers within each group are sorted ascending.
 * Muted ('x') and null entries are ignored; open strings (0) are kept in group 0.
 *
 * @param {Array<import("svguitar").Finger | null>} chord
 * @returns {Array<[number, Array<number>]>}
 */
export function groupByFret(chord: Array<import("svguitar").Finger | null>): Array<[number, Array<number>]>;
/**
 * This function returns true if a chord is doable.
 * A barre is allowed only when it covers every string from its topmost
 * (bass-most) string down to string 1, so any open or lower-fret string
 * in that range prevents using a barre.
 *
 * @param {Array<import("svguitar").Finger | null>} chord
 * @return {boolean}
 */
export default function isChordDoable(chord: Array<import("svguitar").Finger | null>): boolean;
