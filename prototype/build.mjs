import { build } from 'esbuild';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// Before setup the engine lives in ../scaffold; after setup in ../src/app and ../public. Use whichever exists.
const base = existsSync(resolve('../src/app/practice')) ? '..' : '../scaffold';
const ALIASES = {
  '@practice/': resolve(base, 'src/app/practice') + '/',
  '@topics/': resolve(base, 'src/app/topics') + '/',
  '@sandbox/': resolve(base, 'public/sandbox') + '/',
};
const aliases = {
  name: 'aliases',
  setup(b) {
    b.onResolve({ filter: /^@(practice|topics|sandbox)\// }, async (args) => {
      const prefix = Object.keys(ALIASES).find((k) => args.path.startsWith(k));
      const target = ALIASES[prefix] + args.path.slice(prefix.length);
      for (const ext of ['', '.ts', '.js']) if (existsSync(target + ext)) return { path: target + ext };
      return { errors: [{ text: 'not found: ' + target }] };
    });
  },
};

const textRuntime = {
  name: 'text-runtime',
  setup(b) {
    b.onLoad({ filter: /sandbox[\\/]runtime\.js$/ }, (args) => ({ contents: readFileSync(args.path, 'utf8'), loader: 'text' }));
  },
};

const result = await build({
  entryPoints: ['src/main.ts'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2022',
  write: false,
  plugins: [aliases, textRuntime],
  nodePaths: ['node_modules'],
  logLevel: 'warning',
});
// \x3C is '<' in strings, templates and regexes alike, so the HTML parser never sees <script, </script or <!--
const js = result.outputFiles[0].text.replace(/<(\/?script|!--)/gi, '\\x3C$1');
const html = readFileSync('src/index.html', 'utf8').replace('/*__APP__*/', () => js);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/practice-lab.html', html);
console.log('built', (html.length / 1024).toFixed(0) + ' KB');
