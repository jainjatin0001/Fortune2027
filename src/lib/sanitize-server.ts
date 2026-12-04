import 'server-only';
import sanitize from 'sanitize-html';
import {
  ALLOWED_ATTR,
  ALLOWED_TAGS,
  SAFE_IFRAME_ORIGINS,
} from '@/components/admin/RichEditor/utils/sanitize-config';

/**
 * Server-side twin of sanitizeHtml (RichEditor/utils/sanitize.ts), same allowlists.
 *
 * Why not reuse DOMPurify here: on the server isomorphic-dompurify builds a jsdom window at
 * import time, and that crashed every /blog/[slug] page on Vercel with a 500 (even for
 * unknown slugs). sanitize-html is plain JS (htmlparser2), so it runs anywhere.
 */
const OPTIONS: sanitize.IOptions = {
  allowedTags: ALLOWED_TAGS,
  // data-* as well, matching DOMPurify's ALLOW_DATA_ATTR
  allowedAttributes: { '*': [...ALLOWED_ATTR, 'data-*'] },
  // javascript:, vbscript: etc. are dropped because they are not listed
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  // Pasted images can be inline base64
  allowedSchemesByTag: { img: ['http', 'https', 'data'] },
  transformTags: {
    // Video embeds only from known players (same prefix check as the DOMPurify hook)
    iframe: (tagName, attribs) => {
      const { src, ...rest } = attribs;
      const safe = typeof src === 'string' && SAFE_IFRAME_ORIGINS.some((o) => src.startsWith(o));
      return { tagName, attribs: safe ? { ...rest, src } : rest };
    },
  },
};

/** Sanitize stored rich-text HTML on the server. Returns '' for falsy input. */
export function sanitizeHtmlServer(html: string | null | undefined): string {
  if (!html || typeof html !== 'string') return '';
  return sanitize(html, OPTIONS);
}
