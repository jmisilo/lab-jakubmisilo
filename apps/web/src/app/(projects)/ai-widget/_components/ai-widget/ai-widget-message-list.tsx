'use client';

import type { ChatStatus } from 'ai';
import type { FC, PointerEvent as ReactPointerEvent, RefObject } from 'react';

import * as stylex from '@stylexjs/stylex';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import useMeasure from 'react-use-measure';

import type { AIWidgetMessage } from './types';
import { LoadingText } from '../loading-text';
import { AIWidgetAssistantMessage } from './ai-widget-assistant-message';
import { AIWidgetUserMessage } from './ai-widget-user-message';

type AIWidgetMessageListProps = {
  messages: AIWidgetMessage[];
  status: ChatStatus;
};

const RESIZE_HANDLE_MIN_HEIGHT = 160;
const RESIZE_HANDLE_MAX_HEIGHT = 720;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

const MESSAGE_LIST_TRANSITION = {
  duration: 0.28,
  ease: EASE_IN_OUT,
};

type AIWidgetResizeHandleProps = {
  listRef: RefObject<HTMLDivElement | null>;
  onDraggingChange: (isDragging: boolean) => void;
  onHeightChange: (height: number) => void;
};

const clampMessageListHeight = (height: number) => {
  const viewportMax =
    typeof window === 'undefined' ? RESIZE_HANDLE_MAX_HEIGHT : window.innerHeight * 0.45;
  const maxHeight = Math.min(RESIZE_HANDLE_MAX_HEIGHT, viewportMax);
  const minHeight = Math.min(RESIZE_HANDLE_MIN_HEIGHT, maxHeight);

  return Math.min(Math.max(height, minHeight), maxHeight);
};

const styles = stylex.create({
  resizeButton: {
    display: 'flex',
    height: 'var(--jm-space-5)',
    width: '100%',
    cursor: 'ns-resize',
    touchAction: 'none',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingTop: 'var(--jm-space-1)',
    outlineStyle: 'none',
    userSelect: 'none',
    color: {
      default: 'var(--jm-color-black)',
      '@media (hover: hover)': { ':hover': '#202020' },
      ':focus-visible': '#202020',
    },
  },
  grip: {
    display: 'block',
    height: 'var(--jm-space-1-25)',
    width: '8.375rem',
    borderRadius: 'var(--jm-radius-full)',
    backgroundColor: 'currentColor',
    boxShadow: '0 1px 0 rgba(255, 255, 255, 0.45)',
    transitionProperty: 'background-color',
    transitionDuration: 'var(--jm-duration-tab)',
    transitionTimingFunction: 'var(--jm-ease-standard)',
  },
  panel: {
    overflow: 'hidden',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    paddingInline: 'var(--jm-space-1)',
  },
  topSpacer: {
    height: 'var(--jm-space-4)',
    flexShrink: 0,
  },
  bottomSpacer: {
    height: 'var(--jm-space-5)',
    flexShrink: 0,
  },
  listContainer: {
    position: 'relative',
  },
  handle: {
    position: 'absolute',
    insetInline: 0,
    top: 'calc(-1 * var(--jm-space-3))',
    zIndex: 10,
  },
  list: {
    display: 'flex',
    maxHeight: 'min(37.5rem, 45vh)',
    scrollbarWidth: 'thin',
    flexDirection: 'column',
    rowGap: 'var(--jm-space-3)',
    overflowX: 'hidden',
    overflowY: 'auto',
    paddingInline: 'var(--jm-space-3)',
    fontSize: 'var(--jm-font-size-sm)',
    lineHeight: 'var(--jm-line-height-sm)',
  },
  resized: (height: number) => ({
    height: `${height}px`,
  }),
});

const AIWidgetResizeHandle: FC<AIWidgetResizeHandleProps> = ({
  listRef,
  onDraggingChange,
  onHeightChange,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef<{ pointerId: number; startHeight: number; startY: number } | null>(
    null,
  );

  const setDragging = useCallback(
    (nextIsDragging: boolean) => {
      setIsDragging(nextIsDragging);
      onDraggingChange(nextIsDragging);
    },
    [onDraggingChange],
  );

  const stopDragging = useCallback(
    (event: ReactPointerEvent<HTMLButtonElement>) => {
      const dragState = dragStateRef.current;

      if (dragState && event.currentTarget.hasPointerCapture(dragState.pointerId)) {
        event.currentTarget.releasePointerCapture(dragState.pointerId);
      }

      dragStateRef.current = null;
      setDragging(false);
    },
    [setDragging],
  );

  return (
    <button
      type="button"
      aria-label="Resize AI response panel"
      aria-pressed={isDragging}
      {...stylex.props(styles.resizeButton)}
      onPointerDown={(event) => {
        if (event.button !== 0) {
          return;
        }

        if (!listRef.current) {
          return;
        }

        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        dragStateRef.current = {
          pointerId: event.pointerId,
          startHeight: listRef.current.getBoundingClientRect().height,
          startY: event.clientY,
        };
        setDragging(true);
      }}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') {
          return;
        }

        if (!listRef.current) {
          return;
        }

        event.preventDefault();

        const step = event.shiftKey ? 48 : 24;
        const direction = event.key === 'ArrowUp' ? 1 : -1;
        onHeightChange(
          clampMessageListHeight(listRef.current.getBoundingClientRect().height + step * direction),
        );
      }}
      onPointerMove={(event) => {
        const dragState = dragStateRef.current;

        if (!dragState || event.pointerId !== dragState.pointerId) {
          return;
        }

        const nextHeight = dragState.startHeight + dragState.startY - event.clientY;
        onHeightChange(clampMessageListHeight(nextHeight));
      }}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onLostPointerCapture={() => {
        dragStateRef.current = null;
        setDragging(false);
      }}
    >
      <motion.span
        animate={{
          opacity: isDragging ? 1 : 0.82,
          scaleX: isDragging ? 1.08 : 1,
        }}
        {...stylex.props(styles.grip)}
        transition={MESSAGE_LIST_TRANSITION}
      />
    </button>
  );
};

export const AIWidgetMessageList: FC<AIWidgetMessageListProps> = ({ messages, status }) => {
  const listRef = useRef<HTMLDivElement>(null);
  const [chatContentRef, chatContentBounds] = useMeasure();
  const [height, setHeight] = useState<number>();
  const [isResizing, setIsResizing] = useState(false);

  const lastMessage = messages.at(-1);
  const lastMessagePartCount = lastMessage?.parts.length ?? 0;

  const hasRenderableMessageParts = useCallback((message: AIWidgetMessage) => {
    return message.parts.some((part) => {
      if (part.type === 'text') {
        return part.text.trim().length > 0;
      }

      if (part.type === 'tool-retrieve-match-detail') {
        return true;
      }

      return part.type === 'reasoning';
    });
  }, []);

  const shouldShowLoader =
    status === 'submitted' || (status === 'streaming' && lastMessage?.role !== 'assistant');
  const shouldShowResizeHandle = messages.some((message) => {
    return message.role === 'assistant' && hasRenderableMessageParts(message);
  });

  useEffect(() => {
    const list = listRef.current;

    if (!list) {
      return;
    }

    const animationFrame = window.requestAnimationFrame(() => {
      list.scrollTo({
        top: list.scrollHeight,
        behavior: 'smooth',
      });
    });

    return () => {
      window.cancelAnimationFrame(animationFrame);
    };
  }, [chatContentBounds.height, lastMessage?.id, lastMessagePartCount, messages.length, status]);

  useEffect(() => {
    const syncHeightWithViewport = () => {
      setHeight((currentHeight) => {
        if (currentHeight === undefined) {
          return currentHeight;
        }

        return clampMessageListHeight(currentHeight);
      });
    };

    window.addEventListener('resize', syncHeightWithViewport);
    window.addEventListener('orientationchange', syncHeightWithViewport);

    return () => {
      window.removeEventListener('resize', syncHeightWithViewport);
      window.removeEventListener('orientationchange', syncHeightWithViewport);
    };
  }, []);

  if (messages.length === 0) {
    return null;
  }

  return (
    <motion.div
      animate={{ height: height === undefined ? chatContentBounds.height : height + 36 }}
      {...stylex.props(styles.panel)}
      initial={{ height: 0 }}
      transition={isResizing ? { duration: 0 } : MESSAGE_LIST_TRANSITION}
    >
      <div ref={chatContentRef} {...stylex.props(styles.content)}>
        <div {...stylex.props(styles.topSpacer)} />

        <div {...stylex.props(styles.listContainer)}>
          <AnimatePresence initial={false}>
            {shouldShowResizeHandle && (
              <motion.div
                key="resize-handle"
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                {...stylex.props(styles.handle)}
                exit={{
                  opacity: 0,
                  y: 4,
                  filter: 'blur(4px)',
                  transition: {
                    duration: 0.18,
                    ease: EASE_IN_OUT,
                  },
                }}
                initial={{ opacity: 0, y: 6, filter: 'blur(6px)' }}
                transition={{
                  delay: 2,
                  duration: 0.34,
                  ease: EASE_IN_OUT,
                }}
              >
                <AIWidgetResizeHandle
                  listRef={listRef}
                  onDraggingChange={setIsResizing}
                  onHeightChange={setHeight}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div
            ref={listRef}
            {...stylex.props(styles.list, height !== undefined && styles.resized(height))}
          >
            <AnimatePresence initial={false}>
              {messages.map((message) => {
                if (message.role === 'user') {
                  return <AIWidgetUserMessage key={message.id} message={message} />;
                }

                if (message.role === 'system') {
                  return null;
                }

                return (
                  <AIWidgetAssistantMessage
                    key={message.id}
                    message={message}
                    showLoader={!hasRenderableMessageParts(message) && status === 'streaming'}
                  />
                );
              })}

              {shouldShowLoader && <LoadingText>Loading</LoadingText>}
            </AnimatePresence>
          </div>
        </div>

        <div {...stylex.props(styles.bottomSpacer)} />
      </div>
    </motion.div>
  );
};
