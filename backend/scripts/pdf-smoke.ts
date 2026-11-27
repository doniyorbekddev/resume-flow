/**
 * PDF smoke test: renders a short and a very long CV with every template using real Chromium,
 * writes the PDFs (and PNG page previews when `pdftoppm` is available) to backend/tmp/pdf-smoke.
 *
 * Usage: npm --workspace=backend run pdf:smoke
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import {
  TEMPLATE_IDS,
  SHOWCASE_SAMPLE_CONTENT,
  createDefaultThemeSettings,
  type ResumeContent,
} from '@resumeflow/shared';
import { generateResumePdf, closePdfBrowser } from '../src/modules/pdf/pdf.service';

export function buildLongContent(): ResumeContent {
  const base = SHOWCASE_SAMPLE_CONTENT;
  return {
    ...base,
    personalInfo: {
      ...base.personalInfo,
      website: 'https://very-long-portfolio-domain-name-for-testing-wrapping.example.com/projects/2026/resume',
    },
    summary: base.summary + ' ' + base.summary,
    experience: Array.from({ length: 9 }, (_, i) => ({
      ...base.experience[i % base.experience.length],
      id: `exp-long-${i}`,
      position: `${base.experience[i % 2].position} ${i + 1}`,
      bullets: [
        ...base.experience[i % 2].bullets,
        'Coordinated cross-functional delivery with product, design, QA, and infrastructure teams across three time zones to ship releases predictably every two weeks.',
      ],
    })),
    education: [...base.education, { ...base.education[0], id: 'edu-2', degree: 'Master of Science' }],
    skills: Array.from({ length: 18 }, (_, i) => ({ id: `sk-${i}`, name: `Skill ${i + 1}` })),
    projects: Array.from({ length: 4 }, (_, i) => ({ ...base.projects[0], id: `p-${i}`, name: `Project ${i + 1}` })),
    certifications: Array.from({ length: 4 }, (_, i) => ({ ...base.certifications[0], id: `c-${i}` })),
  };
}

export function countPdfPages(pdf: Buffer): number {
  return (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
}

async function main() {
  const outDir = path.resolve(__dirname, '../tmp/pdf-smoke');
  fs.mkdirSync(outDir, { recursive: true });
  let hasPdftoppm = true;
  try {
    execFileSync('pdftoppm', ['-v'], { stdio: 'ignore' });
  } catch {
    hasPdftoppm = false;
  }

  const results: string[] = [];
  for (const templateId of TEMPLATE_IDS) {
    for (const [label, content] of [
      ['short', SHOWCASE_SAMPLE_CONTENT],
      ['long', buildLongContent()],
    ] as const) {
      const pdf = await generateResumePdf({
        templateId,
        language: 'en',
        themeSettings: createDefaultThemeSettings(),
        content,
      });
      const file = path.join(outDir, `${templateId}-${label}.pdf`);
      fs.writeFileSync(file, pdf);
      if (hasPdftoppm) {
        execFileSync('pdftoppm', ['-png', '-r', '50', file, path.join(outDir, `${templateId}-${label}`)]);
      }
      results.push(`${templateId.padEnd(10)} ${label.padEnd(6)} pages=${countPdfPages(pdf)} bytes=${pdf.length}`);
    }
  }
  await closePdfBrowser();
  console.log(results.join('\n'));
  console.log(`Output: ${outDir}`);
}

if (require.main === module) {
  main().catch(async (err) => {
    console.error(err);
    await closePdfBrowser();
    process.exit(1);
  });
}
