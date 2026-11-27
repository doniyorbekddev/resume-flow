import fs from 'fs';
import path from 'path';
import {
  FONT_PACKAGES,
  renderResumeHtml as renderSharedResumeHtml,
  type FontFamily,
  type RenderParams,
} from '@resumeflow/shared';

/** Subsets embedded into PDFs: Latin (EN/UZ Latin), Latin-Ext, and Cyrillic (UZ Cyrillic / future RU). */
const EMBEDDED_SUBSETS = new Set(['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext']);
const fontCssCache = new Map<FontFamily, string>();

/**
 * Reads the self-hosted fontsource stylesheet and inlines the woff2 files as base64,
 * so fonts render identically on any server (no network access or system fonts required).
 */
export function getEmbeddedFontCss(fontFamily: FontFamily): string {
  const cached = fontCssCache.get(fontFamily);
  if (cached !== undefined) return cached;

  const pkg = FONT_PACKAGES[fontFamily];
  let css = '';
  if (pkg) {
    try {
      const pkgDir = path.dirname(require.resolve(`${pkg}/package.json`));
      const indexCss = fs.readFileSync(path.join(pkgDir, 'index.css'), 'utf8');
      css = indexCss
        .split('/*')
        .slice(1)
        .map((block) => {
          const name = block.slice(0, block.indexOf('*/')).trim();
          const match = name.match(/-(latin-ext|latin|cyrillic-ext|cyrillic|greek-ext|greek|vietnamese|math|symbols)-wght-normal$/);
          if (!match || !EMBEDDED_SUBSETS.has(match[1])) return '';
          const face = block.slice(block.indexOf('@font-face'));
          return face.replace(/url\(\.\/files\/([^)]+)\)/g, (_m, file: string) => {
            const data = fs.readFileSync(path.join(pkgDir, 'files', file)).toString('base64');
            return `url(data:font/woff2;base64,${data})`;
          });
        })
        .filter(Boolean)
        .join('\n');
    } catch (err) {
      console.warn(`[pdf] Could not embed font "${fontFamily}"; falling back to system fonts.`, err);
      css = '';
    }
  }
  fontCssCache.set(fontFamily, css);
  return css;
}

export function renderResumeHtml(params: RenderParams): string {
  return renderSharedResumeHtml(params, {
    fontCss: getEmbeddedFontCss(params.themeSettings?.fontFamily ?? 'inter'),
  });
}
