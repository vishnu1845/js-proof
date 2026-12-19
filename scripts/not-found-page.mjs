// 404 PAGE FOR STATIC HOSTS: written after every build (npm "postbuild").
// Cloudflare Pages and GitHub Pages answer unknown URLs with a top-level 404.html (and status 404).
// Without one, Cloudflare treats the site as a single-page app and serves index.html for every URL.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/js-proof/browser/404/index.html', 'dist/js-proof/browser/404.html');
console.log('404.html: copied from the prerendered /404 page');
