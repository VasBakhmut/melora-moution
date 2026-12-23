import { copyFile, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

let html = await readFile('index.html', 'utf8');
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
if (host) {
  const image = new URL('/assets/images/table.webp', 'https://' + host);
  html = html.replace('property="og:image" content="assets/images/table.webp"',
    'property="og:image" content="' + image.href + '"');
}

// Copy only public assets referenced by the page, including the dynamic clip URLs.
const files = new Set(html.match(/assets\/[\w/-]+\.(?:svg|woff2|webp)/g));
for (const [, name] of html.matchAll(/'(\d{2}-[a-z-]+)'/g)) {
  files.add('assets/videos/' + name + '.mp4');
}
for (const font of ['inter', 'bodoni-moda']) files.add('assets/fonts/' + font + '-license.txt');
if ([...files].filter(file => file.endsWith('.mp4')).length !== 4) {
  throw new Error('Expected all four video clips');
}
for (const file of files) {
  if (!(await stat(file)).size) throw new Error('Empty asset ' + file);
  await mkdir(dirname('dist/' + file), { recursive: true });
  await copyFile(file, 'dist/' + file);
}
await writeFile('dist/index.html', html);
console.log('Built MELORA with ' + files.size + ' assets.');
