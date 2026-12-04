/**
 * Allowlists shared by the browser sanitizer (DOMPurify, ./sanitize.ts) and the
 * server sanitizer (sanitize-html, src/lib/sanitize-server.ts). Edit here so both stay in step.
 * No imports on purpose: importing this must not pull in a DOM library.
 */
export const ALLOWED_TAGS = [
  // Structural
  'div', 'p', 'span', 'br', 'hr',
  // Headings
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  // Inline formatting
  'strong', 'b', 'em', 'i', 'u', 's', 'del', 'ins', 'mark',
  'sup', 'sub', 'code', 'kbd', 'samp', 'var',
  // Lists
  'ul', 'ol', 'li',
  // Blockquote / pre
  'blockquote', 'pre',
  // Tables
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'colgroup', 'col',
  // Media
  'img', 'figure', 'figcaption',
  // Links
  'a',
  // Video embed (iframe — restricted to safe sources below)
  'iframe',
  // Math render output spans/divs (KaTeX)
  'math', 'annotation', 'semantics', 'mrow', 'mn', 'mi', 'mo', 'msup', 'msub',
  'msubsup', 'mfrac', 'msqrt', 'mroot', 'mtext', 'mspace', 'mover', 'munder',
  'munderover', 'mtable', 'mtr', 'mtd', 'mlabeledtr',
];

export const ALLOWED_ATTR = [
  // Universal
  'class', 'id', 'style',
  // Images
  'src', 'alt', 'width', 'height', 'loading',
  // Links
  'href', 'target', 'rel',
  // Tables
  'colspan', 'rowspan', 'scope', 'align', 'valign',
  // Iframes (video embeds)
  'allow', 'allowfullscreen', 'frameborder', 'sandbox', 'title',
  // Data attributes (Tiptap uses these for math source)
  'data-math-src', 'data-type', 'data-language',
  // Math
  'xmlns', 'display', 'alttext', 'encoding',
];

export const SAFE_IFRAME_ORIGINS = [
  'https://www.youtube.com',
  'https://youtube.com',
  'https://www.youtube-nocookie.com',
  'https://player.vimeo.com',
  'https://vimeo.com',
];
