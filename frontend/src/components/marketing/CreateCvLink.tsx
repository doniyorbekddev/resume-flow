'use client';

import Link from 'next/link';
import type { VariantProps } from 'class-variance-authority';
import type { TemplateId } from '@resumeflow/shared';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

/**
 * Primary "create a CV" call to action. Server-renders as a link to /register (crawlable,
 * works without JS) and switches to the builder for signed-in users after hydration.
 */
export function CreateCvLink({
  template,
  className,
  variant,
  size,
  children,
}: {
  template?: TemplateId;
  className?: string;
  children: React.ReactNode;
} & VariantProps<typeof buttonVariants>) {
  const { isAuthenticated } = useAuth();
  const query = template ? `?template=${template}` : '';
  const href = isAuthenticated ? `/builder/new${query}` : `/register${query}`;

  return (
    <Link href={href} className={cn(buttonVariants({ variant, size }), className)}>
      {children}
    </Link>
  );
}
