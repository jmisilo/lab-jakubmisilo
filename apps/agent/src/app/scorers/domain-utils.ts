import type { ScorerRunInputForAgent, ScorerRunOutputForAgent } from '@mastra/core/evals';

import { KnowledgeContextNoteTag } from '../knowledge/context';

// Keep tools and visible text in execution order. Provider metadata (especially
// encrypted reasoning), system prompts and repeated history can dwarf the answer.
function messagesForJudge(messages: ScorerRunOutputForAgent) {
  return messages.map(({ role, content }) => ({
    role,
    parts: content.parts
      .map((part) => {
        if (part.type === 'text') {
          return { text: part.text };
        }

        if (part.type === 'tool-invocation') {
          const { toolName, args, state, result, isError, errorText } = part.toolInvocation;
          return { toolName, args, state, result, isError, errorText };
        }
      })
      .filter(Boolean),
  }));
}

export function serializeEvaluation({
  input,
  output,
  groundTruth,
}: {
  // Mastra passes the raw turn input for per-turn scorers.
  input?: ScorerRunInputForAgent | string;
  output?: ScorerRunOutputForAgent;
  groundTruth?: unknown;
}) {
  const context = typeof input === 'string' ? undefined : input;
  const evidence = {
    input: context ? messagesForJudge(context.inputMessages) : input,
    output: messagesForJudge(output ?? []),
    groundTruth,
    knowledge: context?.taggedSystemMessages[KnowledgeContextNoteTag]?.map((note) => note.content),
    history: context && messagesForJudge(context.rememberedMessages),
  };

  // Bound individual fields, never cut the JSON before the final answer or reference.
  return JSON.stringify(evidence, (_key, value) => {
    if (value instanceof Uint8Array) {
      return `[binary ${value.byteLength} bytes]`;
    }
    return typeof value === 'string' && value.length > 4_000 ? `${value.slice(0, 4_000)}…` : value;
  });
}
