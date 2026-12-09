// Entry program for the boost-x-daily-20261208-2000 bounty on make.fun.
//
// The entry itself is four posts on X, each a reply to a different one of
// @makefunai's newest posts, all from @MingluL19015. This program does the
// one job the house asks of it: it carries POSTS.json — the list of those
// four posts' addresses — from the repository into the output directory and
// exits 0. The house reads the posts from X and scores their reposts,
// quotes and likes; nothing written here is scored.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourceFile = resolve(botDir, 'POSTS.json');
const targetFile = resolve(outDir, 'POSTS.json');

if (!existsSync(sourceFile)) {
  console.error(`POSTS.json not found in ${botDir}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(sourceFile, targetFile);
console.log(`copied ${sourceFile} -> ${targetFile}`);
