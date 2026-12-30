import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import { createElement } from 'react';

/** Elements that can carry a Stack layout while retaining their native semantics. */
const STACK_ELEMENTS = [
  'article',
  'aside',
  'div',
  'footer',
  'form',
  'header',
  'li',
  'main',
  'nav',
  'ol',
  'section',
  'ul',
] as const;

export type StackElement = (typeof STACK_ELEMENTS)[number];

/** JM spacing decisions, expressed by intent instead of a raw CSS value. */
export type StackGap = 'none' | 'tight' | 'compact' | 'comfortable' | 'section';

/** JM surface roles accepted by the layout primitive. */
export type StackSurface = 'default' | 'subtle' | 'muted' | 'selection' | 'skeleton';

/** Alignment decisions for the cross axis. */
export type StackAlign = 'start' | 'center' | 'end' | 'stretch';

/** Alignment decisions for the main axis. */
export type StackJustify = 'start' | 'center' | 'end' | 'between';

/** The supported main-axis directions. */
export type StackDirection = 'column' | 'row';

/** Whether children may continue on another line. */
export type StackWrap = 'nowrap' | 'wrap';

interface StackLayoutProps {
  /** Render a semantic native element instead of the default `div`. */
  as?: StackElement;
  /** The JM spacing decision between children. Defaults to `comfortable`. */
  gap?: StackGap;
  /** The JM surface role behind the stack. Defaults to `default`. */
  surface?: StackSurface;
  /** Cross-axis alignment. Defaults to `stretch`. */
  align?: StackAlign;
  /** Main-axis distribution. Defaults to `start`. */
  justify?: StackJustify;
  /** Main-axis direction. Defaults to `column`. */
  direction?: StackDirection;
  /** Whether children can wrap. Defaults to `nowrap`. */
  wrap?: StackWrap;
  children?: ReactNode;
}

type StackNativeProps<T extends StackElement> = Omit<
  ComponentPropsWithoutRef<T>,
  keyof StackLayoutProps | 'className' | 'style'
>;

/**
 * A closed, semantic layout primitive. Native element props are forwarded, but
 * arbitrary `className` and `style` escape hatches are intentionally absent.
 */
export type StackProps<T extends StackElement = StackElement> = StackLayoutProps &
  Omit<StackNativeProps<T>, keyof StackLayoutProps> & { as?: StackElement };

const DEFAULT_GAP: StackGap = 'comfortable';
const DEFAULT_SURFACE: StackSurface = 'default';
const DEFAULT_ALIGN: StackAlign = 'stretch';
const DEFAULT_JUSTIFY: StackJustify = 'start';
const DEFAULT_DIRECTION: StackDirection = 'column';
const DEFAULT_WRAP: StackWrap = 'nowrap';

/**
 * Render a native semantic element with only JM layout decisions.
 *
 * The implementation owns its class name so callers cannot bypass the token
 * vocabulary with arbitrary classes or inline styles.
 */
export function Stack({
  align = DEFAULT_ALIGN,
  as = 'div',
  children,
  direction = DEFAULT_DIRECTION,
  gap = DEFAULT_GAP,
  justify = DEFAULT_JUSTIFY,
  surface = DEFAULT_SURFACE,
  wrap = DEFAULT_WRAP,
  ...props
}: StackProps) {
  const Element = as;

  const attributes = {
    ...props,
    className: 'jm-stack',
    'data-jm-stack': 'true',
    'data-jm-stack-align': align,
    'data-jm-stack-direction': direction,
    'data-jm-stack-gap': gap,
    'data-jm-stack-justify': justify,
    'data-jm-stack-surface': surface,
    'data-jm-stack-wrap': wrap,
  } as unknown as ComponentPropsWithoutRef<StackElement>;

  return createElement(Element as ElementType, attributes as never, children);
}
