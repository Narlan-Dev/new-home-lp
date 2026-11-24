import { useCallback, useEffect, useEffectEvent, useState } from 'react';

export default function useSlideshow(count: number, intervalMs: number) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((current) => (current + 1) % count), [count]);
  const prev = useCallback(() => setIndex((current) => (current - 1 + count) % count), [count]);

  const advance = useEffectEvent(() => next());

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reducedMotion || count < 2) return;

    const timer = window.setInterval(advance, intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, count, intervalMs, index]);

  return { index, next, prev, goTo: setIndex, setPaused };
}
