import type { RichText as RichTextValue } from '../i18n';

export function RichText({ value }: { value: string | RichTextValue }) {
  if (typeof value === 'string') return value;
  return value.map((part, i) => (typeof part === 'string' ? part : <strong key={i}>{part.strong}</strong>));
}
