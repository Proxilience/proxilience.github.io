// Копирует в сайт актуальные макет, логотип и шрифт: node sync.mjs
import { cpSync } from 'node:fs';
const from = new URL('../design/', import.meta.url), to = new URL('./', import.meta.url);
for (const [a, b] of [['mockups.html', 'demo.html'], ['logo/', 'logo/'], ['fonts/', 'fonts/']])
  cpSync(new URL(a, from), new URL(b, to), { recursive: true, filter: s => !s.endsWith('.mjs') });
