'use client';

import type { Dispatch, FC, RefObject, SetStateAction, SubmitEventHandler } from 'react';

import * as stylex from '@stylexjs/stylex';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import useMeasure from 'react-use-measure';

import type { ModelChoice, ThinkingIntensity } from './types';
import { AIWidgetModelSelector } from './ai-widget-model-selector';
import { AIWidgetSubmitButton } from './ai-widget-submit-button';
import { AIWidgetThinkingIntensitySelector } from './ai-widget-thinking-intensity-selector';
import { FORM_TRANSITION } from './constants';

type AIWidgetFormProps = {
  disabled: boolean;
  forceExpanded: boolean;
  formRef: RefObject<HTMLFormElement | null>;
  input: string;
  onExpandedChange?: (isExpanded: boolean) => void;
  onInputChange: Dispatch<SetStateAction<string>>;
  onSelectNextModel: () => void;
  onSelectNextThinkingIntensity: () => void;
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  selectedModel: ModelChoice;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  thinkingIntensity: ThinkingIntensity;
};

export const AIWidgetForm: FC<AIWidgetFormProps> = ({
  disabled,
  forceExpanded,
  formRef,
  input,
  onExpandedChange,
  onInputChange,
  onSelectNextModel,
  onSelectNextThinkingIntensity,
  onSubmit,
  selectedModel,
  textareaRef,
  thinkingIntensity,
}) => {
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [formContentRef, formContentBounds] = useMeasure();

  const isExpanded = forceExpanded || isFocusedWithin || input.trim().length > 0;

  useEffect(() => {
    onExpandedChange?.(isExpanded);
  }, [isExpanded, onExpandedChange]);

  return (
    <motion.form
      ref={formRef}
      onSubmit={onSubmit}
      onFocus={() => {
        setIsFocusedWithin(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocusedWithin(false);
        }
      }}
      animate={{
        height: formContentBounds.height ? formContentBounds.height : 'auto',
      }}
      {...stylex.props(styles.form)}
      initial={false}
      transition={FORM_TRANSITION}
    >
      <motion.div
        ref={formContentRef}
        {...stylex.props(styles.content, !isExpanded && styles.collapsedContent)}
        transition={FORM_TRANSITION}
      >
        <motion.div
          {...stylex.props(styles.inputRow)}
          animate={{ y: isExpanded ? 8 : 0 }}
          transition={FORM_TRANSITION}
        >
          <div {...stylex.props(styles.inputContainer)}>
            {/** @note native placeholder might get buggy on smaller devices, as it might occupy more than one line, causing height flickering on input expand */}
            {input.length === 0 && (
              <span aria-hidden="true" {...stylex.props(styles.placeholder)}>
                Ask about this match - tactics, players, key moments...
              </span>
            )}

            <textarea
              ref={textareaRef}
              rows={1}
              name="input"
              id="input"
              {...stylex.props(
                styles.textarea,
                input.length === 0 && styles.empty,
                isExpanded ? styles.expanded : styles.collapsed,
              )}
              value={input}
              onChange={(event) => onInputChange(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !disabled) {
                  event.preventDefault();

                  formRef.current?.requestSubmit();
                  textareaRef.current?.focus();
                }
              }}
            />
          </div>

          {!isExpanded && <div {...stylex.props(styles.spacer)} aria-hidden />}
        </motion.div>

        <div {...stylex.props(styles.actions)}>
          <AnimatePresence initial={false} mode="popLayout">
            {isExpanded && (
              <motion.div
                key="expanded-selectors"
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                {...stylex.props(styles.selectors)}
                exit={{
                  y: 6,
                  opacity: 0,
                  filter: 'blur(6px)',
                  transition: { duration: 0.21, ease: 'easeIn' },
                }}
                initial={{ opacity: 0, y: 6, filter: 'blur(6px)' }}
                transition={{
                  duration: 0.36,
                  delay: 0.15,
                  ease: [0.23, 1, 0.32, 1],
                }}
              >
                <AIWidgetModelSelector
                  selectedModel={selectedModel}
                  onSelectNextModel={onSelectNextModel}
                />

                <AIWidgetThinkingIntensitySelector
                  thinkingIntensity={thinkingIntensity}
                  onSelectNextThinkingIntensity={onSelectNextThinkingIntensity}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div {...stylex.props(styles.submitPosition, isExpanded && styles.expandedPosition)}>
          <AIWidgetSubmitButton disabled={disabled} />
        </div>
      </motion.div>
    </motion.form>
  );
};

const styles = stylex.create({
  form: {
    position: 'relative',
    // Keep focus from scrolling the form while its height animates.
    overflow: 'clip',
    borderRadius: 'var(--jm-radius-3xl)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#f2f2f2',
    backgroundColor: 'var(--jm-color-surface-default)',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    paddingLeft: 'var(--jm-space-4)',
    paddingRight: 'var(--jm-space-4)',
  },
  collapsedContent: { paddingRight: 'var(--jm-space-2)' },
  inputRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: 'var(--jm-space-2)',
    paddingBlock: 'var(--jm-space-2)',
  },
  inputContainer: {
    position: 'relative',
    width: '100%',
    flex: '1',
  },
  placeholder: {
    pointerEvents: 'none',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    zIndex: 0,
    height: '100%',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    color: '#959595',
  },
  textarea: {
    position: 'relative',
    zIndex: 10,
    height: 'auto',
    width: '100%',
    minWidth: 0,
    flex: '1',
    resize: 'none',
    caretColor: 'var(--jm-color-black)',
    outlineStyle: 'none',
    visibility: { default: null, ':disabled': 'hidden' },
    color: 'var(--jm-color-black)',
  },
  empty: { color: 'transparent' },
  expanded: { fieldSizing: 'content', maxHeight: '3lh' },
  collapsed: {
    maxHeight: 'var(--jm-space-5)',
    minHeight: 'var(--jm-space-5)',
    overflow: 'hidden',
    lineHeight: 'var(--jm-line-height-sm)',
  },
  spacer: { width: 'var(--jm-space-8)', height: 'var(--jm-space-8)' },
  actions: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  selectors: {
    display: 'flex',
    alignItems: 'center',
    columnGap: 'var(--jm-space-1-5)',
    paddingTop: 'var(--jm-space-6)',
    paddingBottom: 'var(--jm-space-4)',
  },
  submitPosition: {
    position: 'absolute',
    right: 'var(--jm-space-2)',
    bottom: 'var(--jm-space-1-5)',
    transitionProperty: 'translate',
    transitionDuration: 'var(--jm-duration-slow)',
    transitionTimingFunction: 'var(--jm-ease-standard)',
  },
  expandedPosition: {
    translate: 'calc(-1 * var(--jm-space-2)) calc(-1 * var(--jm-space-2-25))',
  },
});
