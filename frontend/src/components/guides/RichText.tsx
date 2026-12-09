import Link from 'next/link';
import { localePath, type Locale } from '@/i18n/config';

const LINK_RE = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Renders guide text, turning [label](/path) into locale-prefixed internal links. */
export function RichText({ text, locale }: { text: string; locale: Locale }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_RE)) {
    const [full, label, path] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      <Link key={index} href={localePath(locale, path)} className="font-medium text-primary underline-offset-4 hover:underline">
        {label}
      </Link>,
    );
    last = index + full.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Plain-text version (for meta descriptions and JSON-LD). */
export function stripLinks(text: string): string {
  return text.replace(LINK_RE, '$1');
}
