import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface RevealProps {
  children: ReactNode;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}

/** Fades its children in the first time they scroll into view. */
export function Reveal({ children, className, style }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const classes = ['reveal', inView && 'is-visible', className].filter(Boolean).join(' ');
  return (
    <div ref={ref} className={classes} style={style}>
      {children}
    </div>
  );
}
