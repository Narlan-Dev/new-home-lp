import { useEffect, useState } from 'react';

interface Options {
  minMs?: number;
  timeoutMs?: number;
}

export default function useImagesReady(urls: string[], { minMs = 600, timeoutMs = 6000 }: Options = {}) {
  const [ready, setReady] = useState(false);
  const key = urls.join('|');

  useEffect(() => {
    let cancelled = false;
    const startedAt = Date.now();

    const images = key
      ? key.split('|').map(
          (src) =>
            new Promise<void>((resolve) => {
              const image = new Image();
              image.onload = () => resolve();
              image.onerror = () => resolve();
              image.src = src;
            })
        )
      : [];
    const fonts = document.fonts?.ready.then(() => undefined) ?? Promise.resolve();
    const giveUp = new Promise<void>((resolve) => setTimeout(resolve, timeoutMs));

    const timer: { id?: ReturnType<typeof setTimeout> } = {};
    void Promise.race([Promise.all([fonts, ...images]), giveUp]).then(() => {
      if (cancelled) return;
      timer.id = setTimeout(() => setReady(true), Math.max(0, minMs - (Date.now() - startedAt)));
    });

    return () => {
      cancelled = true;
      clearTimeout(timer.id);
    };
  }, [key, minMs, timeoutMs]);

  return ready;
}
