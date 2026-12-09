import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'CV Builder' };

export default function BuilderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
