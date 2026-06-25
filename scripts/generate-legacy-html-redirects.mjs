#!/usr/bin/env node
/**
 * GitHub Pages static export does not honor Next redirects.
 * Emit legacy .html shim files that meta-refresh to clean URLs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT = path.join(ROOT, 'out');
const siteConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-config.json'), 'utf8'));

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) {
    return files;
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
      files.push(full);
    }
  }
  return files;
}

function main() {
  if (!siteConfig.legacyHtmlRedirects) {
    return;
  }
  const pages = walk(OUT);
  for (const file of pages) {
    const rel = path.relative(OUT, file);
    if (rel.endsWith('/index.html')) {
      continue;
    }
    const target = '/' + rel.replace(/\.html$/, '').split(path.sep).join('/');
    const basePath = siteConfig.basePath.replace(/\/$/, '');
    const url = `${basePath}${target.replace(basePath, '')}`;
    const redirectFile = file; // already .html
    const content = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=${url}"><link rel="canonical" href="${url}"><script>location.replace(${JSON.stringify(url)})</script></head><body><p><a href="${url}">Redirecting…</a></p></body></html>`;
    fs.writeFileSync(redirectFile, content);
  }
  console.log(`[legacy-html] processed ${pages.length} html files`);
}

main();
