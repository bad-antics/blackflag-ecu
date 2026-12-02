#!/usr/bin/env node
/* Syntax-check all app JS files — run: node tests/syntax-check.js */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dirs = ['js', 'js/pages', 'electron'];
let fail = 0, total = 0;
for (const d of dirs) {
  const dir = path.join(root, d);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.js'))) {
    total++;
    try {
      execSync(`node --check "${path.join(dir, f)}"`, { stdio: 'pipe' });
    } catch (e) {
      fail++;
      console.error('FAIL', path.join(d, f));
      console.error(e.stderr ? e.stderr.toString() : e.message);
    }
  }
}
console.log(`${total - fail}/${total} files OK`);
process.exit(fail ? 1 : 0);
