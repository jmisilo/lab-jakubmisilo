'use client';

import type { FC } from 'react';

import * as stylex from '@stylexjs/stylex';
import { RiOpenaiFill } from 'react-icons/ri';
import { SiClaude } from 'react-icons/si';

import type { AIWidgetModel } from '@labjm/types/ai-widget';

import { GeminiIcon } from '../gemini-icon';

export const WIDGET_TRANSITION = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 34,
};

export const FORM_TRANSITION = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 34,
};

export const MODEL_CHOICES = [
  {
    id: 'openai-gpt-5.5',
    provider: 'OpenAI',
    label: 'GPT 5.5',
    Icon: () => <RiOpenaiFill {...stylex.props(styles.icon, styles.openAI)} />,
  },
  {
    id: 'claude-opus-4.8',
    provider: 'Claude',
    label: 'Opus 4.8',
    Icon: () => <SiClaude {...stylex.props(styles.icon, styles.claude)} />,
  },
  {
    id: 'google-gemini-3.1-pro',
    provider: 'Google',
    label: 'Gemini 3.1 Pro',
    Icon: () => <GeminiIcon {...stylex.props(styles.icon)} />,
  },
] as const satisfies ReadonlyArray<{
  id: AIWidgetModel;
  provider: string;
  label: string;
  Icon: FC;
}>;

export const THINKING_INTENSITIES = ['low', 'medium', 'high'] as const;

const styles = stylex.create({
  icon: { width: 'var(--jm-space-3-5)', height: 'var(--jm-space-3-5)' },
  openAI: { color: 'var(--jm-color-black)' },
  claude: { color: '#D97757' },
});
