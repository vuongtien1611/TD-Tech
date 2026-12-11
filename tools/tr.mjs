// Merges every translation table into one lookup used by the generator.
import { TR as TR1 } from './translations.mjs';
import { TR2 } from './translations-2.mjs';
import { TR3 } from './translations-3.mjs';
import { DT } from './data-translations.mjs';

const norm = (v) => (Array.isArray(v) ? { en: v[0], ja: v[1] } : v);
export const TR_ALL = {};
export const EXTRA = {}; // strings used by browser JS (validation, form messages …) – vi/en/ja
for (const src of [TR1, TR2, TR3]) {
  for (const [k, v] of Object.entries(src)) {
    if (k === '__extra') Object.assign(EXTRA, v);
    else TR_ALL[k] = norm(v);
  }
}
// DICT: Vietnamese source string -> {en, ja}; used for content data (projects, products) and unkeyed attributes (alt text …)
export const DICT = {};
for (const [vi, v] of Object.entries(DT)) DICT[vi] = norm(v);
