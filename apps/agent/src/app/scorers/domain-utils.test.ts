import type { ScorerRunOutputForAgent } from '@mastra/core/evals';

import { describe, expect, it } from 'vitest';

import { KnowledgeContextNoteTag } from '../knowledge/context';
import { serializeEvaluation } from './domain-utils';

function message(
  role: 'user' | 'assistant',
  parts: ScorerRunOutputForAgent[number]['content']['parts'],
): ScorerRunOutputForAgent[number] {
  return { id: 'message', createdAt: new Date(), role, content: { format: 2, parts } };
}

describe('domain scorer evidence', () => {
  it('keeps current tool results, the answer and reference even with large provider metadata', () => {
    const noise = 'private-metadata'.repeat(4_000);
    const previous = message('assistant', [{ type: 'text', text: 'Previous reply' }]);
    previous.content.metadata = { reasoningEncryptedContent: noise };

    const prompt = serializeEvaluation({
      input: {
        inputMessages: [message('user', [{ type: 'text', text: 'Where do I train?' }])],
        rememberedMessages: [previous],
        systemMessages: [{ role: 'system', content: noise }],
        taggedSystemMessages: {
          [KnowledgeContextNoteTag]: [{ role: 'system', content: 'Gym: Vektor Fitness' }],
        },
      },
      output: [
        message('assistant', [
          {
            type: 'tool-invocation',
            toolInvocation: {
              state: 'result',
              toolCallId: 'call',
              toolName: 'read_knowledge',
              args: { action: 'search', query: 'gym' },
              result: { ok: true, content: 'Vektor Fitness' },
            },
          },
          { type: 'text', text: 'At Vektor Fitness.' },
        ]),
      ],
      groundTruth: 'Vektor Fitness',
    });

    expect(prompt).not.toContain('private-metadata');
    expect(JSON.parse(prompt)).toMatchObject({
      input: [{ parts: [{ text: 'Where do I train?' }] }],
      history: [{ parts: [{ text: 'Previous reply' }] }],
      knowledge: ['Gym: Vektor Fitness'],
      output: [
        {
          parts: [
            {
              toolName: 'read_knowledge',
              args: { action: 'search', query: 'gym' },
              result: { ok: true, content: 'Vektor Fitness' },
            },
            { text: 'At Vektor Fitness.' },
          ],
        },
      ],
      groundTruth: 'Vektor Fitness',
    });
  });

  it('preserves a failed tool call and the final reply after an oversized result', () => {
    const prompt = serializeEvaluation({
      input: 'Search my Gmail.',
      output: [
        message('assistant', [
          {
            type: 'tool-invocation',
            toolInvocation: {
              state: 'result',
              toolCallId: 'call',
              toolName: 'read_gmail',
              args: { action: 'search' },
              result: { ok: false, details: 'x'.repeat(50_000), message: 'Disconnected' },
              isError: true,
            },
          },
          { type: 'text', text: 'I could not search Gmail.' },
        ]),
      ],
    });

    expect(prompt.length).toBeLessThan(5_000);
    expect(JSON.parse(prompt)).toMatchObject({
      input: 'Search my Gmail.',
      output: [
        {
          parts: [
            { result: { ok: false, message: 'Disconnected' }, isError: true },
            { text: 'I could not search Gmail.' },
          ],
        },
      ],
    });
  });
});
