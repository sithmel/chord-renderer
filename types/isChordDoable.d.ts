/**
 * @param {import("svguitar").Finger} finger
 * @returns {boolean}
 */
export function isFretted(finger: import("svguitar").Finger): boolean;
/**
 * Group fretted strings by fret, ordered by ascending fret.
 * Guitar string numbers within each group are sorted ascending.
 * Open (0), muted ('x') and null entries are ignored.
 *
 * @param {Array<import("svguitar").Finger>} chord
 * @returns {Array<[number, Array<number>]>}
 */
export function groupByFret(chord: Array<import("svguitar").Finger>): Array<[number, Array<number>]>;
/**
 * This function returns true if a chord is doable
 * @param {Array<import("svguitar").Finger>} chord
 * @return {boolean}
 */
export default function isChordDoable(chord: Array<import("svguitar").Finger>): boolean;
