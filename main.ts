const { mkdirSync, writeFileSync } = require('node:fs');

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  "Buy my ice ramp, penguin. Belly-slide to work in seconds. I've seen you walk. You look like you're carrying soup.",
  'utf8',
);
