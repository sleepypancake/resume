import { useEffect, useRef } from 'react';

/** Calls `onEnter` every time the element scrolls into view. */
export function useOnEnter<T extends Element>(onEnter: () => void, threshold: number) {
  const ref = useRef<T>(null);
  const callback = useRef(onEnter);

  useEffect(() => {
    callback.current = onEnter;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) callback.current();
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return ref;
}
