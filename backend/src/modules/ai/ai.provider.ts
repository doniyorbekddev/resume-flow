import { env } from '../../config/env';
import { ServiceUnavailableError, AppError } from '../../utils/errors';

export interface AiCompletionRequest {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  maxTokens?: number;
}

export interface AiCompletionResult {
  text: string;
  provider: string;
  model: string;
  tokensUsed: number;
}

export interface AiProvider {
  readonly name: string;
  readonly model: string;
  complete(request: AiCompletionRequest): Promise<AiCompletionResult>;
}

class OpenAiProvider implements AiProvider {
  public readonly name = 'openai';
  public readonly model: string;
  private readonly apiKey: string;

  constructor(apiKey: string, model?: string) {
    this.apiKey = apiKey;
    this.model = model || 'gpt-4o-mini';
  }

  async complete(request: AiCompletionRequest): Promise<AiCompletionResult> {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        temperature: request.temperature ?? 0.4,
        max_tokens: request.maxTokens ?? 600,
        messages: [
          { role: 'system', content: request.systemPrompt },
          { role: 'user', content: request.userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      throw new AppError(
        `AI provider request failed (${response.status}). Please verify your AI_API_KEY and model configuration.`,
        502,
        'AI_PROVIDER_ERROR',
        env.NODE_ENV === 'development' ? errText : undefined,
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      usage?: { total_tokens?: number };
    };

    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) {
      throw new AppError('AI provider returned an empty response', 502, 'AI_EMPTY_RESPONSE');
    }

    return {
      text,
      provider: this.name,
      model: this.model,
      tokensUsed: data.usage?.total_tokens ?? 0,
    };
  }
}

class GeminiProvider implements AiProvider {
  public readonly name = 'gemini';
  public readonly model: string;
  private readonly apiKey: string;

  constructor(apiKey: string, model?: string) {
    this.apiKey = apiKey;
    this.model = model || 'gemini-2.0-flash';
  }

  async complete(request: AiCompletionRequest): Promise<AiCompletionResult> {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      this.model,
    )}:generateContent?key=${encodeURIComponent(this.apiKey)}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: request.systemPrompt }],
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: request.userPrompt }],
          },
        ],
        generationConfig: {
          temperature: request.temperature ?? 0.4,
          maxOutputTokens: request.maxTokens ?? 600,
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      throw new AppError(
        `AI provider request failed (${response.status}). Please verify your AI_API_KEY and model configuration.`,
        502,
        'AI_PROVIDER_ERROR',
        env.NODE_ENV === 'development' ? errText : undefined,
      );
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      usageMetadata?: { totalTokenCount?: number };
    };

    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim();
    if (!text) {
      throw new AppError('AI provider returned an empty response', 502, 'AI_EMPTY_RESPONSE');
    }

    return {
      text,
      provider: this.name,
      model: this.model,
      tokensUsed: data.usageMetadata?.totalTokenCount ?? 0,
    };
  }
}

export function isAiConfigured(): boolean {
  return Boolean(env.AI_API_KEY && env.AI_API_KEY.trim().length > 0);
}

export function getAiProvider(): AiProvider {
  if (!isAiConfigured()) {
    throw new ServiceUnavailableError(
      'AI features are not configured on this server. Set AI_PROVIDER (openai or gemini) and AI_API_KEY in backend/.env to enable AI writing assistance.',
      'AI_NOT_CONFIGURED',
      {
        requiredEnvVars: ['AI_PROVIDER', 'AI_API_KEY'],
        optionalEnvVars: ['AI_MODEL'],
      },
    );
  }

  if (env.AI_PROVIDER === 'gemini') {
    return new GeminiProvider(env.AI_API_KEY, env.AI_MODEL || undefined);
  }

  return new OpenAiProvider(env.AI_API_KEY, env.AI_MODEL || undefined);
}
