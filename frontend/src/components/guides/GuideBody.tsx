import type { Locale } from '@/i18n/config';
import type { GuideSection } from '@/content/guides';
import { RichText } from './RichText';

export function GuideBody({ sections, locale }: { sections: GuideSection[]; locale: Locale }) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{section.heading}</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            {section.blocks.map((block, i) => {
              switch (block.type) {
                case 'p':
                  return (
                    <p key={i}>
                      <RichText text={block.text} locale={locale} />
                    </p>
                  );
                case 'ul':
                  return (
                    <ul key={i} className="list-disc space-y-2 pl-5">
                      {block.items.map((item) => (
                        <li key={item}>
                          <RichText text={item} locale={locale} />
                        </li>
                      ))}
                    </ul>
                  );
                case 'ol':
                  return (
                    <ol key={i} className="list-decimal space-y-2 pl-5">
                      {block.items.map((item) => (
                        <li key={item}>
                          <RichText text={item} locale={locale} />
                        </li>
                      ))}
                    </ol>
                  );
                case 'example':
                  return (
                    <figure key={i} className="rounded-lg border-l-4 border-primary bg-primary/5 p-4">
                      <figcaption className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {block.label}
                      </figcaption>
                      <blockquote className="mt-2 text-sm text-foreground">{block.text}</blockquote>
                    </figure>
                  );
              }
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
