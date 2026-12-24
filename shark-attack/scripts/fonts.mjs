// Copies the game's lettering into www/fonts so it works without internet.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
mkdirSync('www/fonts', { recursive: true });
for (const [from, to] of [
  ['lilita-one/files/lilita-one-latin-400-normal.woff2', 'lilita-one.woff2'],
  ['nunito/files/nunito-latin-700-normal.woff2', 'nunito-700.woff2'],
  ['nunito/files/nunito-latin-900-normal.woff2', 'nunito-900.woff2'],
]) {
  const src = 'node_modules/@fontsource/' + from;
  if (existsSync(src)) copyFileSync(src, 'www/fonts/' + to);
  else console.warn('Font not found, the game will use a plain font instead: ' + src);
}
