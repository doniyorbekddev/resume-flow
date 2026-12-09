import { ChevronDown } from 'lucide-react';

/**
 * Accessible FAQ list built on <details>/<summary>: no JavaScript needed and every answer
 * is present in the server-rendered HTML.
 */
export function Faq({ items, firstOpen = false }: { items: Array<{ q: string; a: string }>; firstOpen?: boolean }) {
  return (
    <div className="divide-y rounded-lg border bg-card">
      {items.map((item, idx) => (
        <details key={item.q} className="group p-5" open={firstOpen && idx === 0}>
          <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <h3 className="flex items-center justify-between gap-4 text-left text-sm font-medium">
              {item.q}
              <ChevronDown
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              />
            </h3>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
