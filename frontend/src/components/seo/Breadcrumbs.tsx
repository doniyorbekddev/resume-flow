import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { localePath, type Locale } from '@/i18n/config';
import { breadcrumbSchema, type BreadcrumbItem } from '@/lib/structured-data';
import { UI } from '@/content/ui';
import { JsonLd } from './JsonLd';

/** Visible breadcrumb trail + matching BreadcrumbList JSON-LD. The last item is the current page. */
export function Breadcrumbs({ locale, items }: { locale: Locale; items: BreadcrumbItem[] }) {
  const trail: BreadcrumbItem[] = [{ name: UI[locale].home, path: '/' }, ...items];
  return (
    <>
      <nav aria-label={UI[locale].breadcrumbLabel} className="text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          {trail.map((item, i) => {
            const isLast = i === trail.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {isLast ? (
                  <span aria-current="page" className="text-foreground">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={localePath(locale, item.path)} className="hover:text-foreground">
                      {item.name}
                    </Link>
                    <ChevronRight aria-hidden="true" className="h-3 w-3" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(locale, trail)} />
    </>
  );
}
