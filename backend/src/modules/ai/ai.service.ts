import { prisma } from '../../lib/prisma';
import { getAiProvider } from './ai.provider';
import type {
  AiSummaryInput,
  AiImproveExperienceInput,
  AiGenerateBulletsInput,
  AiSuggestSkillsInput,
  AiTranslateInput,
} from '@resumeflow/shared';

const INTEGRITY_RULES = `
STRICT RULES:
- Improve clarity, impact, and professionalism using ONLY the facts provided by the user.
- NEVER invent employment history, companies, dates, degrees, certifications, metrics, or personal achievements that were not provided.
- Return plain text only (no markdown code fences or commentary).
`.trim();

async function logUsage(userId: string, action: string, provider: string, model: string, tokensUsed: number) {
  try {
    await prisma.aiUsageLog.create({
      data: { userId, action, provider, model, tokensUsed },
    });
  } catch {
    // Do not fail user request if usage logging encounters a transient DB issue
  }
}

export async function generateOrImproveSummary(userId: string, input: AiSummaryInput) {
  const provider = getAiProvider();
  const langName = input.language === 'uz' ? 'Uzbek' : 'English';

  const systemPrompt = `You are an expert career coach and executive resume writer. Write concise, authentic CV summaries in ${langName}.\n${INTEGRITY_RULES}`;

  const contextLines: string[] = [];
  if (input.context.title) contextLines.push(`Target role: ${input.context.title}`);
  if (input.context.skills?.length) contextLines.push(`Skills: ${input.context.skills.join(', ')}`);
  if (input.context.experience?.length) {
    contextLines.push(
      `Experience:\n${input.context.experience
        .map((e) => `- ${e.position} at ${e.company}${e.description ? `: ${e.description}` : ''}`)
        .join('\n')}`,
    );
  }

  let userPrompt = '';
  if (input.mode === 'generate') {
    userPrompt = `Write a 2-4 sentence professional CV summary in ${langName} with a ${input.tone} tone based ONLY on the following user details:\n${contextLines.join('\n') || 'General professional profile'}`;
  } else if (input.mode === 'tone') {
    userPrompt = `Rewrite the following CV summary in ${langName} with a ${input.tone} tone without adding invented facts:\n\n${input.currentSummary}`;
  } else {
    userPrompt = `Improve the clarity, flow, and impact of this CV summary in ${langName} without inventing any new facts:\n\n${input.currentSummary}\n\nContext:\n${contextLines.join('\n')}`;
  }

  const result = await provider.complete({ systemPrompt, userPrompt });
  await logUsage(userId, `summary:${input.mode}`, result.provider, result.model, result.tokensUsed);

  return { summary: result.text };
}

export async function improveExperience(userId: string, input: AiImproveExperienceInput) {
  const provider = getAiProvider();
  const langName = input.language === 'uz' ? 'Uzbek' : 'English';

  const modeInstruction: Record<AiImproveExperienceInput['mode'], string> = {
    rewrite: 'Rewrite professionally for a modern CV while keeping every fact faithful to the original.',
    concise: 'Make this work experience description significantly more concise and scannable without losing key facts.',
    action_verbs: 'Strengthen the opening and phrasing with clear, accurate action verbs without fabricating metrics.',
  };

  const systemPrompt = `You are an expert resume editor writing in ${langName}.\n${INTEGRITY_RULES}`;
  const userPrompt = `${modeInstruction[input.mode]}\nRole: ${input.position || 'Not specified'} at ${input.company || 'Not specified'}\nOriginal text:\n${input.description}`;

  const result = await provider.complete({ systemPrompt, userPrompt });
  await logUsage(userId, `improve_experience:${input.mode}`, result.provider, result.model, result.tokensUsed);

  return { description: result.text };
}

export async function generateExperienceBullets(userId: string, input: AiGenerateBulletsInput) {
  const provider = getAiProvider();
  const langName = input.language === 'uz' ? 'Uzbek' : 'English';

  const systemPrompt = `You are an expert resume writer writing in ${langName}. Output ONLY a JSON array of ${input.count} strings, each being one concise achievement bullet point.\n${INTEGRITY_RULES}`;
  const userPrompt = `Convert this role description into ${input.count} strong, truthful resume bullet points in ${langName}. Do not invent numbers or achievements not present in the input.\nRole: ${input.position}${input.company ? ` at ${input.company}` : ''}\nDescription:\n${input.description}`;

  const result = await provider.complete({ systemPrompt, userPrompt });
  await logUsage(userId, 'generate_bullets', result.provider, result.model, result.tokensUsed);

  let bullets: string[] = [];
  try {
    const cleaned = result.text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) {
      bullets = parsed.map((item) => String(item).trim()).filter(Boolean);
    }
  } catch {
    bullets = result.text
      .split('\n')
      .map((line) => line.replace(/^[-•*\d.)\s]+/, '').trim())
      .filter(Boolean);
  }

  return { bullets: bullets.slice(0, input.count) };
}

export async function suggestSkills(userId: string, input: AiSuggestSkillsInput) {
  const provider = getAiProvider();
  const langName = input.language === 'uz' ? 'Uzbek' : 'English';

  const systemPrompt = `You are a technical and career advisor. Output ONLY a JSON array of 6 to 10 relevant skill names (short strings) in ${langName}. Exclude skills already listed by the user.`;
  const userPrompt = `Suggest relevant professional skills for the role "${input.title}".\nExisting skills to exclude: ${input.existingSkills.join(', ') || 'None'}\nExperience context: ${input.experienceSummary || 'None provided'}`;

  const result = await provider.complete({ systemPrompt, userPrompt, maxTokens: 300 });
  await logUsage(userId, 'suggest_skills', result.provider, result.model, result.tokensUsed);

  let skills: string[] = [];
  try {
    const cleaned = result.text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) {
      skills = parsed.map((item) => String(item).trim()).filter(Boolean);
    }
  } catch {
    skills = result.text
      .split(/[,\n]/)
      .map((s) => s.replace(/^[-•*\d.)\s]+/, '').trim())
      .filter(Boolean);
  }

  const existingSet = new Set(input.existingSkills.map((s) => s.toLowerCase()));
  const filtered = skills.filter((s) => !existingSet.has(s.toLowerCase())).slice(0, 10);

  return { skills: filtered };
}

export async function translateContent(userId: string, input: AiTranslateInput) {
  const provider = getAiProvider();
  const srcName = input.sourceLanguage === 'uz' ? 'Uzbek' : 'English';
  const tgtName = input.targetLanguage === 'uz' ? 'Uzbek' : 'English';

  const systemPrompt = `You are a professional bilingual resume translator specializing in ${srcName} and ${tgtName}. Preserve all facts, dates, company names, and technical terms accurately.\n${INTEGRITY_RULES}`;
  const userPrompt = `Translate the following CV text from ${srcName} to natural, professional ${tgtName}:\n\n${input.text}`;

  const result = await provider.complete({ systemPrompt, userPrompt, temperature: 0.2, maxTokens: 1200 });
  await logUsage(userId, `translate:${input.sourceLanguage}_${input.targetLanguage}`, result.provider, result.model, result.tokensUsed);

  return { translatedText: result.text };
}
