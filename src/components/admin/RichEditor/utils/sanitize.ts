import DOMPurify from 'isomorphic-dompurify';
import { ALLOWED_ATTR, ALLOWED_TAGS, SAFE_IFRAME_ORIGINS } from './sanitize-config';

/**
 * Strict DOMPurify config — allows rich prose HTML but blocks scripts,
 * event handlers, and unsafe URL schemes.
 *
 * For browser / client components. Server code (route handlers, server components) uses
 * sanitizeHtmlServer from '@/lib/sanitize-server' instead: on the server isomorphic-dompurify
 * loads jsdom, which crashed every /blog/[slug] page on Vercel.
 */

DOMPurify.addHook('uponSanitizeAttribute', (node, data) => {
  // Restrict iframe src to known video origins
  if (node.tagName === 'IFRAME' && data.attrName === 'src') {
    const allowed = SAFE_IFRAME_ORIGINS.some(origin => data.attrValue.startsWith(origin));
    if (!allowed) {
      data.keepAttr = false;
    }
  }
  // Block javascript: URLs
  if (data.attrName === 'href' || data.attrName === 'src') {
    if (/^javascript:/i.test(data.attrValue)) {
      data.keepAttr = false;
    }
  }
});

/**
 * Sanitize an HTML string before saving to DB or rendering in the browser.
 * Returns an empty string for falsy inputs.
 */
export function sanitizeHtml(html: string): string {
  if (!html || typeof html !== 'string') return '';
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: true,
    FORCE_BODY: false,
    RETURN_DOM: false,
    RETURN_DOM_FRAGMENT: false,
  }) as string;
}
