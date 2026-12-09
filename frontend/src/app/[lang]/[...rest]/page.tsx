import { notFound } from 'next/navigation';

/** Rendered on demand for unknown paths under /{locale}/… so the localized 404 is shown inside the site layout. */
export const dynamicParams = true;

export default function CatchAllNotFound() {
  notFound();
}
