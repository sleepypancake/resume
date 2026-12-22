import { useEffect, useState } from 'react';

/** The id of the section being read, or null while the first screen is showing. */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const line = Math.min(window.innerHeight * 0.4, 320);
      const atEnd = window.scrollY > 10 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = ids.filter((id) => {
        const el = document.getElementById(id);
        return el !== null && el.getBoundingClientRect().top <= line;
      });
      setActive((atEnd ? ids.at(-1) : passed.at(-1)) ?? null);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids]);

  return active;
}
