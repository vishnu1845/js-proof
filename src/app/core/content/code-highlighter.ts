import { computed, ElementRef, inject, resource, Service, Signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import type { HighlighterCore } from 'shiki/core';

/** `text` is Shiki's built-in plain text (no grammar to load), used for folder trees and output. */
export type CodeLang = 'javascript' | 'typescript' | 'html' | 'css' | 'json' | 'bash' | 'text';

/**
 * Syntax highlighting with Shiki (same grammars as VS Code).
 * Shiki and its grammars are loaded lazily on first use, so they never touch the initial bundle.
 * Components use injectHighlighted() below, which doesn't need Shiki at all on a prerendered page.
 */
@Service()
export class CodeHighlighter {
  private readonly sanitizer = inject(DomSanitizer);
  private highlighter?: Promise<HighlighterCore>;

  async toHtml(code: string, lang: CodeLang): Promise<SafeHtml> {
    const highlighter = await (this.highlighter ??= loadHighlighter());
    const html = highlighter.codeToHtml(code, {
      lang,
      themes: { dark: 'github-dark-default', light: 'github-light-default' },
      defaultColor: false,
    });

    // Shiki escapes the source text and colors it with inline CSS variables.
    // Angular's sanitizer would strip those styles, so we trust this one known-safe output.
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}

/**
 * Colored code for a component that shows it in its template. The server renders the colors into
 * the page, so the browser reuses them and loads Shiki only when other code shows up (an edit, or
 * a lesson opened without a page load).
 */
export function injectHighlighted(
  source: () => { code: string; lang: CodeLang },
): Signal<SafeHtml | undefined> {
  const highlighter = inject(CodeHighlighter);
  const sanitizer = inject(DomSanitizer);
  const host: HTMLElement = inject(ElementRef).nativeElement;

  // Compared by text: the same component can show another lesson's code later
  const pre = host.querySelector('.shiki');
  const prerendered = pre && {
    code: pre.textContent,
    html: sanitizer.bypassSecurityTrustHtml(pre.outerHTML), // our own HTML, already on the page
  };
  const isPrerendered = () => source().code === prerendered?.code;

  const fresh = resource({
    params: () => (isPrerendered() ? undefined : source()),
    loader: ({ params }) => highlighter.toHtml(params.code, params.lang),
  });
  return computed(() => (isPrerendered() ? prerendered?.html : fresh.value()));
}

/** Picks the grammar from a file name. */
export function langFromPath(path: string): CodeLang {
  if (path.endsWith('.html')) return 'html';
  if (path.endsWith('.css')) return 'css';
  if (path.endsWith('.json')) return 'json';
  if (path.endsWith('.sh')) return 'bash';
  if (path.endsWith('.ts')) return 'typescript';
  if (/\.(js|mjs|cjs)$/.test(path)) return 'javascript';
  return 'text';
}

async function loadHighlighter(): Promise<HighlighterCore> {
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
    import('shiki/core'),
    import('shiki/engine/javascript'),
  ]);

  return createHighlighterCore({
    themes: [
      import('shiki/themes/github-dark-default.mjs'),
      import('shiki/themes/github-light-default.mjs'),
    ],
    langs: [
      import('shiki/langs/javascript.mjs'),
      import('shiki/langs/typescript.mjs'),
      import('shiki/langs/html.mjs'),
      import('shiki/langs/css.mjs'),
      import('shiki/langs/json.mjs'),
      import('shiki/langs/bash.mjs'),
    ],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
}
