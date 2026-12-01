import 'server-only';
import katex from 'katex';
import 'katex/contrib/mhchem'; // \ce{…} chemistry, same as the editor
import { sanitizeHtml } from '@/components/admin/RichEditor/utils/sanitize';

/**
 * Turns stored blog HTML (RichEditor output) into display-ready HTML, on the server:
 *
 *  1. sanitizes it (again — the API already does on save; this is defence in depth)
 *  2. renders editor math nodes (`data-math-src`) with KaTeX
 *  3. rescues LaTeX that was pasted as plain text instead of inserted via the Math button —
 *     typically copied from ChatGPT & co. — which otherwise shows up as raw source:
 *        <p>[<br>\boxed{x=5}<br>]</p>   (the "\[ … \]" display block, backslashes lost on paste)
 *        \[ … \]   $$ … $$   \( … \)
 *
 * Rendering on the server means readers and crawlers get real math, with no flash of raw LaTeX.
 * Only the blog uses this; question/quiz rendering (RichContent) is untouched.
 */
export function renderBlogHtml(html: string | null | undefined): string {
  const clean = sanitizeHtml(html ?? '');
  if (!clean) return '';
  // Leave code samples alone: split out <pre>/<code> and only transform the text around them.
  return clean
    .split(/(<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>)/i)
    .map((part, i) => (i % 2 === 1 ? part : renderMath(part)))
    .join('');
}

// ---------------------------------------------------------------------------

/** Inner content that stays inside one paragraph (no block-level tag boundaries). */
const INLINE_RUN = String.raw`(?:(?!<\/?(?:p|div|li|ul|ol|h[1-6]|blockquote|table)\b)[\s\S])+?`;
const BR = String.raw`<br\s*\/?>`;

const PATTERNS = {
  // Editor math nodes: <span data-type="math-inline" data-math-src="…"></span> / <div data-type="math-block" …></div>
  mathNode: /<(span|div)\b([^>]*\bdata-type="math-(inline|block)"[^>]*)>[\s\S]*?<\/\1>/gi,
  // A whole paragraph that is just "[ <br> latex <br> ]" (backslashes stripped on paste)
  bracketParagraph: new RegExp(String.raw`<p\b[^>]*>\s*\\?\[\s*${BR}(${INLINE_RUN})${BR}\s*\\?\]\s*<\/p>`, 'gi'),
  // Same, but split across three paragraphs: <p>[</p><p>latex</p><p>]</p>
  bracketParagraphs: new RegExp(String.raw`<p\b[^>]*>\s*\\?\[\s*<\/p>\s*<p\b[^>]*>(${INLINE_RUN})<\/p>\s*<p\b[^>]*>\s*\\?\]\s*<\/p>`, 'gi'),
  displayBracket: new RegExp(String.raw`\\\[(${INLINE_RUN})\\\]`, 'g'),
  displayDollar: new RegExp(String.raw`\$\$(${INLINE_RUN})\$\$`, 'g'),
  inlineParen: new RegExp(String.raw`\\\((${INLINE_RUN})\\\)`, 'g'),
};

function renderMath(html: string): string {
  return html
    .replace(PATTERNS.mathNode, (whole, _tag, attrs: string, kind: string) => {
      const src = /\bdata-math-src="([^"]*)"/i.exec(attrs)?.[1];
      if (src === undefined) return whole;
      const display = kind === 'block';
      const out = katexOrNull(decodeEntities(src), display, false) ?? escapeHtml(decodeEntities(src));
      return display ? `<div class="blog-math-block">${out}</div>` : out;
    })
    .replace(PATTERNS.bracketParagraph, (whole, inner: string) => block(whole, inner))
    .replace(PATTERNS.bracketParagraphs, (whole, inner: string) => block(whole, inner))
    .replace(PATTERNS.displayBracket, (whole, inner: string) => inline(whole, inner, true))
    .replace(PATTERNS.displayDollar, (whole, inner: string) => inline(whole, inner, true))
    .replace(PATTERNS.inlineParen, (whole, inner: string) => inline(whole, inner, false));
}

/** Pasted LaTeX that fills a paragraph → standalone display block. Untouched if it isn't valid LaTeX. */
function block(original: string, inner: string): string {
  const out = katexOrNull(toLatex(inner), true, true);
  return out ? `<div class="blog-math-block">${out}</div>` : original;
}

/** Pasted LaTeX inside running text. KaTeX's display output is a <span>, so it is valid inside <p>. */
function inline(original: string, inner: string, display: boolean): string {
  return katexOrNull(toLatex(inner), display, true) ?? original;
}

/** HTML fragment captured from a paragraph → LaTeX source. */
function toLatex(fragment: string): string {
  return decodeEntities(fragment.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')).trim();
}

/**
 * strict = true for text we only *guess* is LaTeX: on a parse error return null so the
 * original text is kept instead of showing a red KaTeX error.
 */
function katexOrNull(src: string, displayMode: boolean, strict: boolean): string | null {
  if (!src.trim()) return null;
  try {
    return katex.renderToString(src, { displayMode, throwOnError: strict, output: 'html' });
  } catch {
    return null;
  }
}

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&#x27;|&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export type TocEntry = { id: string; text: string };

/**
 * Gives every <h2> in rendered blog HTML an id (kept if the editor already set one)
 * and returns the list for the "On this page" table of contents.
 */
export function withHeadingIds(html: string): { html: string; toc: TocEntry[] } {
  const toc: TocEntry[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi, (whole, attrs: string, inner: string) => {
    const text = decodeEntities(inner.replace(/<[^>]+>/g, '')).trim();
    if (!text) return whole;
    const existing = /\bid="([^"]+)"/i.exec(attrs)?.[1];
    let id = existing ?? (text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'section');
    if (!existing) {
      let n = 2;
      const base = id;
      while (used.has(id)) id = `${base}-${n++}`;
    }
    used.add(id);
    toc.push({ id, text });
    return existing ? whole : `<h2${attrs} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}
