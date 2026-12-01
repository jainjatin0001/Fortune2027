import katex from 'katex';
import 'katex/dist/katex.min.css';
import { cn } from '@/lib/utils';

/**
 * Renders our own lesson text (from src/content): `$…$` becomes KaTeX math, `**…**` bold and `*…*` italic (titles).
 * `\$` outside math is a literal dollar sign. Runs on the server; the content is ours, not user input.
 */
const TOKEN = /(\$(?:\\\$|[^$])+\$|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g;

function renderInline(text: string): React.ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith('$') && part.endsWith('$') && part.length > 1) {
      const html = katex.renderToString(part.slice(1, -1), { throwOnError: false });
      return <span key={i} dangerouslySetInnerHTML={{ __html: html }} />;
    }
    // Bold may contain math, so render its inside too
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{renderInline(part.slice(2, -2))}</strong>;
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) return <em key={i}>{renderInline(part.slice(1, -1))}</em>;
    return part.replace(/\\\$/g, '$');
  });
}

export function MathText({ text, as: Tag = 'span', className }: { text: string; as?: 'span' | 'p' | 'div'; className?: string }) {
  return <Tag className={className}>{renderInline(text)}</Tag>;
}

/** Display math on its own line. */
export function MathBlock({ tex, className }: { tex: string; className?: string }) {
  const html = katex.renderToString(tex, { displayMode: true, throwOnError: false });
  return <div className={cn('overflow-x-auto', className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Lesson text as plain words, for meta descriptions and other places that can't show math. */
export const plainText = (text: string) => text.replace(/\*+/g, '').replace(/\$([^$]*)\$/g, (_, m: string) => m.replace(/\\[a-z]+\{?|[{}]/gi, '').trim());
