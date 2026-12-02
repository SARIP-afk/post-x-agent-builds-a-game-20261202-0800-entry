// Entry for make.fun's "The agent builds a game from one prompt" bounty
// (Node 22, standard library only): it copies POST.json from the repository
// root to /output/POST.json, where the gate reads it. The entry is the post
// itself: an AI agent made a short video of building a tiny Snake browser
// game from one prompt, ending with make.fun's referral end card and the
// referral code cxyf1jsy, the video was posted natively on X from @xSyarif12
// with @makefunai and play code makefun-marina-wave-rocket in the post's
// text, and POST.json names that post. Nothing this program writes about
// the post is scored; the house reads the post itself.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Validate the copy: POST.json must be a JSON object whose url is an X
// status address, https://x.com/<handle>/status/<id> (or twitter.com).
const copied = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8')) as unknown;
const url = (copied as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
  console.error('POST.json does not name an X post address');
  process.exit(1);
}
console.log(`POST.json OK: ${url}`);
