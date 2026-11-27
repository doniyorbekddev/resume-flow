import fs from 'fs';
import puppeteer, { type Browser } from 'puppeteer';
import { env } from '../../config/env';
import { renderResumeHtml } from './templateRenderer';
import type { RenderParams } from '@resumeflow/shared';

export function buildPdfFilename(fullName: string | undefined, title: string): string {
  const clean = (value: string | undefined) =>
    (value ?? '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9\s_-]/g, '')
      .trim()
      .replace(/\s+/g, '_');

  const base = clean(fullName) || clean(title) || 'Resume';
  return `${base}_CV.pdf`;
}

function resolveChromiumPath(): string | undefined {
  if (env.PUPPETEER_EXECUTABLE_PATH) return env.PUPPETEER_EXECUTABLE_PATH;
  const macChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (process.platform === 'darwin' && fs.existsSync(macChrome)) return macChrome;
  return undefined; // use Puppeteer's bundled Chrome
}

let browserPromise: Promise<Browser> | null = null;

/** Reuses a single headless browser across requests; relaunches automatically if it crashes. */
async function getBrowser(): Promise<Browser> {
  if (browserPromise) {
    const existing = await browserPromise.catch(() => null);
    if (existing?.connected) return existing;
    browserPromise = null;
  }
  const launching = puppeteer.launch({
    headless: true,
    executablePath: resolveChromiumPath(),
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
  });
  browserPromise = launching;
  try {
    const browser = await launching;
    browser.on('disconnected', () => {
      if (browserPromise === launching) browserPromise = null;
    });
    return browser;
  } catch (err) {
    browserPromise = null;
    throw err;
  }
}

export async function closePdfBrowser() {
  const browser = await browserPromise?.catch(() => null);
  browserPromise = null;
  await browser?.close().catch(() => undefined);
}

export async function generateResumePdf(params: RenderParams): Promise<Buffer> {
  const html = renderResumeHtml(params);
  const browser = await getBrowser();
  const page = await browser.newPage();
  try {
    // The document is fully self-contained (inline fonts + data-URL photos): block any network access.
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      const url = req.url();
      if (url.startsWith('data:') || url === 'about:blank') return void req.continue();
      return void req.abort();
    });
    await page.setContent(html, { waitUntil: 'load', timeout: 30_000 });
    await page.evaluateHandle('document.fonts.ready');
    await page.emulateMediaType('print');
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      timeout: 30_000,
    });
    return Buffer.from(pdf);
  } finally {
    await page.close().catch(() => undefined);
  }
}
