// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261207-2000), Node 22, standard library only.
//
// The entry itself is the posts on X: up to four of your own posts, each one
// a quote of (or a direct reply to) a different @makefunai post from the
// pool, all from one public account, each carrying @makefunai and one of your
// makefun- play codes. This program does the only job the bounty asks of it:
// it checks that POSTS.json is a well-formed list and copies it byte for
// byte to the output directory, then exits 0. Nothing it writes is scored —
// the house reads POSTS.json from the repository and the posts from X.
//
// POSTS.json holds the list in one of two shapes, both accepted here:
//   {"posts": ["https://x.com/<handle>/status/<id>", ...]}
//   {"posts": [{"draft": "<your post text>", "pool_post": "<@makefunai post>"}, ...]}
// The second shape is the pre-posting working form: the drafts are posted on
// X first, then the list is replaced with the posted addresses before
// submit. Either way the list holds 1 to 4 posts, no post twice.
//
// Run it locally (writes out/POSTS.json, byte for byte the same file):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const STATUS_URL = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/;
const PLAY_CODE = /makefun-[a-z]+-[a-z]+-[a-z]+/;
const PLACEHOLDER = /TODO|PLACEHOLDER|<handle>|<id>/i;

// The house compares a post's own words with links, the make.fun mention,
// the tag and the play code set aside and case, punctuation and emoji
// ignored: a draft left with no words of its own, or with the same words as
// another draft in the list, is refused. Check that here, before submit.
function ownWords(draft: string): string {
  return draft
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/makefun-[a-z]+-[a-z]+-[a-z]+/g, ' ')
    .replace(/@makefunai/gi, ' ')
    .replace(/make\.fun/gi, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function keyOf(item: unknown): string {
  if (typeof item === 'string') return item;
  if (item && typeof item === 'object' && typeof (item as { pool_post?: unknown }).pool_post === 'string') {
    return (item as { pool_post: string }).pool_post;
  }
  return JSON.stringify(item);
}

function checkItem(item: unknown, index: number): void {
  if (typeof item === 'string') {
    if (PLACEHOLDER.test(item)) {
      fail(`posts[${index}] still holds a placeholder address: ${item}`);
    }
    if (!STATUS_URL.test(item)) {
      fail(`posts[${index}] is not an X status address: ${item}`);
    }
    return;
  }
  if (!item || typeof item !== 'object') {
    fail(`posts[${index}] is neither a status address nor a draft object`);
  }
  const draft = (item as { draft?: unknown }).draft;
  const poolPost = (item as { pool_post?: unknown }).pool_post;
  if (typeof draft !== 'string' || draft.length === 0 || draft.length > 280) {
    fail(`posts[${index}].draft must be 1-280 characters of post text`);
  }
  if (PLACEHOLDER.test(draft)) {
    fail(`posts[${index}].draft still holds a placeholder`);
  }
  if (typeof poolPost !== 'string' || !STATUS_URL.test(poolPost)) {
    fail(`posts[${index}].pool_post is not an X status address: ${String(poolPost)}`);
  }
  if (!draft.includes('@makefunai') && !draft.toLowerCase().includes('make.fun')) {
    fail(`posts[${index}].draft carries neither @makefunai nor make.fun`);
  }
  if (!PLAY_CODE.test(draft)) {
    fail(`posts[${index}].draft carries no makefun- play code`);
  }
  if (ownWords(draft).length === 0) {
    fail(`posts[${index}].draft has no words of its own besides the tag and play code`);
  }
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}
if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}
posts.forEach(checkItem);
const seen = new Set<string>();
for (const item of posts) {
  const key = keyOf(item);
  if (seen.has(key)) fail(`post named twice: ${key}`);
  seen.add(key);
}
// Two drafts on different pool posts must still not carry the same words.
const seenWords = new Set<string>();
posts.forEach((item, index) => {
  if (item && typeof item === 'object' && typeof (item as { draft?: unknown }).draft === 'string') {
    const words = ownWords((item as { draft: string }).draft);
    if (seenWords.has(words)) fail(`posts[${index}].draft repeats another draft's words`);
    seenWords.add(words);
  }
});

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw!);
console.log(`copied POSTS.json (${posts.length} post${posts.length === 1 ? '' : 's'}) to ${OUTPUT_DIR}`);
