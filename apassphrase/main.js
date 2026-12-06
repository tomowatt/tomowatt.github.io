import { colours } from './dictionary/colours.js';
import { animals } from './dictionary/animals.js';
import { verbs } from './dictionary/verbs.js';
import { adverbs } from './dictionary/adverbs.js';
import { adjectives } from './dictionary/adjectives.js';
import { sports } from './emoji/sports.js';
import { animals as emojiAnimals } from './emoji/animals.js';
import { foods } from './emoji/foods.js';
import { weathers } from './emoji/weathers.js';

const passphrase = document.getElementById('passphrase');
const emojiWords = document.getElementById('emoji-words');
const emojiIcons = document.getElementById('emoji-icons');
const copyStatus = document.getElementById('copy-status');
const random = new Uint32Array(1);

function choose(entries) {
  const limit = 2 ** 32 - (2 ** 32 % entries.length);
  do {
    crypto.getRandomValues(random);
  } while (random[0] >= limit);
  return entries[random[0] % entries.length];
}

function generatePassphrase() {
  passphrase.value = [colours, animals, verbs, adverbs, adjectives]
    .map(words => choose(words).replace(/\s+/g, ''))
    .join('-');
  copyStatus.textContent = '';
}

function generateEmojiPhrase() {
  const entries = [sports, emojiAnimals, foods, weathers]
    .map(dictionary => Object.entries(choose(dictionary))[0]);
  emojiWords.textContent = entries.map(([word]) => word).join(' · ');
  emojiIcons.textContent = entries.map(([, code]) =>
    code.replace(/U([0-9a-f]{6,8})/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
  ).join(' ');
}

document.getElementById('generate').addEventListener('click', generatePassphrase);
document.getElementById('generate-emoji').addEventListener('click', generateEmojiPhrase);
document.getElementById('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(passphrase.value);
    copyStatus.textContent = 'Copied.';
  } catch {
    copyStatus.textContent = 'Select the phrase to copy it manually.';
  }
});

generatePassphrase();
generateEmojiPhrase();
