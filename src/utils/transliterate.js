const MATRA_MAP = {
  a: 'ା',
  i: 'ି',
  ii: 'ୀ',
  u: 'ୁ',
  uu: 'ୂ',
  e: 'େ',
  q: 'ୋ',
  o: 'ଓ',
  f: '୍',
};

const MATRA_VALUES = new Set(Object.values(MATRA_MAP));
const SORTED_MATRA_KEYS = Object.keys(MATRA_MAP).sort((a, b) => b.length - a.length);

const VOWEL_MAP = {
  a: 'ଅ',
  aa: 'ଆ',
  i: 'ଇ',
  ii: 'ଈ',
  u: 'ଉ',
  uu: 'ଊ',
  e: 'ଏ',
  ai: 'ଐ',
  o: 'ଓ',
  au: 'ଔ',
  ru: 'ଋ',
};

const CONSONANT_MAP = {
  k: 'କ',
  K: 'ଖ',
  g: 'ଗ',
  G: 'ଘ',
  ng: 'ଙ',
  c: 'ଚ',
  C: 'ଛ',
  j: 'ଜ',
  J: 'ଝ',
  ny: 'ଞ',
  t: 'ଟ',
  d: 'ଡ',
  D: 'ଢ',
  n: 'ଣ',
  p: 'ପ',
  b: 'ବ',
  m: 'ମ',
  y: 'ୟ',
  r: 'ର',
  l: 'ଲ',
  A: 'ଅ',
  s: 'ସ',
  S: 'ଶ',
};

const SORTED_CONSONANT_KEYS = Object.keys(CONSONANT_MAP).sort((a, b) => b.length - a.length);

const PUNCT_AND_DIGITS = {
  '.': '।',
  '..': '॥',
  0: '୦',
  1: '୧',
  2: '୨',
  3: '୩',
  4: '୪',
  5: '୫',
  6: '୬',
  7: '୭',
  8: '୮',
  9: '୯',
};

const HALANT_STOP_CHARS = new Set([
  'e', 'i', 'o', 'p', 's', 'x', 'X', 'G', 'c', 'C', 'J', 'y', ']', '[',
  'M', 'z', 'V', ':', '@', '^', '&', '*', '£', '$', '(', ')', '#', '~',
  '`', '¬', 'Q', 'v', 'r', 'P', 'Z', 'S', 'L', 'l', 'K', 'b', 'g', 'h',
  't', 'd', ';', 'q', 'B', 'j', 'k', 'm', 'N', 'n', 'u',
]);

// Direct single-character virtual keyboard mapping
const DIRECT_VIRTUAL_MAP = {
  S: 'ଶ',
  s: 'ସ',
  N: 'ଣ',
  n: 'ନ',
  D: 'ଧ',
  d: 'ଦ',
  H: 'ଃ',
  h: 'ହ',
  C: 'ଛ',
  c: 'ଚ',
  O: 'ଔ',
  o: 'ଓ',
  X: 'କ୍ଷ',
  x: 'ଷ',
  V: 'ଞ୍ଚ',
  v: 'ଯ',
  $: 'ଋ',
  '^': 'ଗ୍ଭ',
  W: '୍ର',
  w: '୍ୱ',
  M: 'ଂ',
  m: 'ମ',
  '~': 'ୖ',
  '#': '୰',
  L: 'ଲ',
  l: 'ଳ',
  J: 'ଝ',
  j: 'ଜ',
  G: 'ଘ',
  g: 'ଗ',
  '@': 'ଁ',
  '£': 'ଐ',
  T: 'ଟ',
  t: 'ତ',
  Y: '୍ୟ',
  y: 'ୟ',
  I: 'ଇ',
  E: 'ଏ',
  A: 'ଆ',
  U: 'ଉ',
  R: 'ୃ',
  P: 'ଫ',
  p: 'ପ',
  B: 'ଭ',
  b: 'ବ',
  '*': 'ଈ',
  '&': 'ଊ',
  '¬': 'ୌ',
  '`': 'ତ୍ତ',
  Q: 'ଠ',
  q: 'ୋ',
  '{': 'ଡ଼',
  '[': 'ଡ',
  '}': 'ଢ଼',
  ']': 'ଢ',
  ':': ':',
  ';': '.',
  Z: 'ଙ',
  z: 'ଞ',
  F: 'ଥ',
  K: 'ଖ',
  k: 'କ',
};

function transliterateFallback(sliceLower, nextChar, prevOdiaChar) {
  for (const [key, val] of Object.entries(PUNCT_AND_DIGITS)) {
    if (sliceLower.startsWith(key)) {
      return { char: val, skip: key.length - 1 };
    }
  }

  if (prevOdiaChar && !MATRA_VALUES.has(prevOdiaChar)) {
    for (const mKey of SORTED_MATRA_KEYS) {
      const mVal = MATRA_MAP[mKey];
      if (sliceLower.startsWith(mKey) && mVal) {
        return { char: mVal, skip: mKey.length - 1 };
      }
    }
  }

  for (const cKey of SORTED_CONSONANT_KEYS) {
    const cVal = CONSONANT_MAP[cKey];
    if (sliceLower.startsWith(cKey)) {
      if (sliceLower.slice(cKey.length, cKey.length + 2) === 'ru') {
        return { char: cVal, skip: cKey.length - 1 };
      }
      for (const mKey of SORTED_MATRA_KEYS) {
        if (sliceLower.slice(cKey.length).startsWith(mKey) && MATRA_MAP[mKey]) {
          return { char: cVal, skip: cKey.length - 1 };
        }
      }
      if (nextChar && !HALANT_STOP_CHARS.has(nextChar)) {
        return { char: cVal + '୍', skip: cKey.length - 1 };
      }
      return { char: cVal, skip: cKey.length - 1 };
    }
  }

  for (const [vKey, vVal] of Object.entries(VOWEL_MAP)) {
    if (sliceLower.startsWith(vKey)) {
      return { char: vVal, skip: vKey.length - 1 };
    }
  }

  if (sliceLower.startsWith('krushna')) {
    return { char: 'କୃଷ୍ଣ', skip: 6 };
  }

  return { char: sliceLower[0], skip: 0 };
}

/**
 * Build an indexed lookup structure for fast dictionary matching while preserving
 * exact priority order of entries.
 */
export function buildDictionaryIndex(specialWords = []) {
  const indexed = specialWords.map((entry, idx) => ({
    ...entry,
    idx,
    lowerKey: entry.regex ? '' : String(entry.key || '').toLowerCase(),
    compiledRegex: entry.regex ? safeCompileRegex(entry.key) : null,
  }));

  const buckets = new Map();
  const regexEntries = [];

  for (const item of indexed) {
    if (item.regex) {
      if (item.compiledRegex) regexEntries.push(item);
    } else if (item.lowerKey.length > 0) {
      const first = item.lowerKey[0];
      if (!buckets.has(first)) buckets.set(first, []);
      buckets.get(first).push(item);
    }
  }

  return { buckets, regexEntries };
}

function safeCompileRegex(pattern) {
  try {
    return new RegExp(pattern, 'i');
  } catch {
    return null;
  }
}

/**
 * Transliterates mixed Phonetic + Virtual-Keyboard English input into Odia Unicode.
 */
export function transliterateToOdia(input, dictIndex) {
  if (!input) return '';

  const lowerInput = input.toLowerCase();
  let output = '';
  let i = 0;

  while (i < input.length) {
    let matched = false;

    if (dictIndex) {
      // Check regex entries first if any exist
      if (dictIndex.regexEntries.length > 0) {
        const rest = input.slice(i);
        for (const entry of dictIndex.regexEntries) {
          const exec = entry.compiledRegex.exec(rest);
          if (exec && exec.index === 0 && exec[0].length > 0) {
            output += entry.value;
            i += exec[0].length;
            matched = true;
            break;
          }
        }
        if (matched) continue;
      }

      const firstChar = lowerInput[i];
      const candidates = dictIndex.buckets.get(firstChar);
      if (candidates) {
        for (const entry of candidates) {
          if (lowerInput.startsWith(entry.lowerKey, i)) {
            output += entry.value;
            i += entry.lowerKey.length;
            matched = true;
            break;
          }
        }
        if (matched) continue;
      }
    }

    const ch = input[i];
    if (Object.prototype.hasOwnProperty.call(DIRECT_VIRTUAL_MAP, ch)) {
      output += DIRECT_VIRTUAL_MAP[ch];
      i += 1;
      continue;
    }

    if (ch === ' ') {
      if (i > 0 && input[i - 1] === 'r' && output.endsWith('ର୍')) {
        output = output.slice(0, -1);
      }
      output += ' ';
      i += 1;
      continue;
    }

    const sliceLower = lowerInput.slice(i);
    const nextChar = i + 1 < input.length ? input[i + 1] : null;
    const prevOdiaChar = output.slice(-1);
    const { char, skip } = transliterateFallback(sliceLower, nextChar, prevOdiaChar);

    // Preserve original uppercase/newline/whitespace characters if fallback echoed sliceLower[0]
    output += skip === 0 && char === sliceLower[0] ? ch : char;
    i += 1 + skip;
  }

  return output;
}
