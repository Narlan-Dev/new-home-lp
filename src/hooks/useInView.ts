import { useCallback, useState } from 'react';

interface InViewState {
  visible: boolean;
  order: number;
}

interface Target {
  group?: string;
  listener: (order: number) => void;
}

const targets = new Map<Element, Target>();
let observer: IntersectionObserver | undefined;
let listeningToScroll = false;

const visualOrder = (a: Element, b: Element) => {
  const ra = a.getBoundingClientRect();
  const rb = b.getBoundingClientRect();
  return Math.abs(ra.top - rb.top) > 8 ? ra.top - rb.top : ra.left - rb.left;
};

function reveal(elements: Element[]) {
  const counters = new Map<string | undefined, number>();
  [...elements].sort(visualOrder).forEach((element) => {
    const target = targets.get(element);
    if (!target) return;
    const order = counters.get(target.group) ?? 0;
    counters.set(target.group, order + 1);
    targets.delete(element);
    observer?.unobserve(element);
    target.listener(order);
  });
}

function revealRemainingAtBottom() {
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) reveal([...targets.keys()]);
}

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) =>
      reveal(
        entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target)
          .filter((element) => targets.has(element))
      ),
    { rootMargin: '0px 0px -10% 0px' }
  );

  if (!listeningToScroll) {
    listeningToScroll = true;
    window.addEventListener('scroll', revealRemainingAtBottom, { passive: true });
    window.addEventListener('resize', revealRemainingAtBottom, { passive: true });
  }
  return observer;
}

export default function useInView<T extends Element = HTMLElement>(group?: string) {
  const [state, setState] = useState<InViewState>({ visible: false, order: 0 });

  const ref = useCallback(
    (node: T | null) => {
      if (!node) return;

      if (typeof IntersectionObserver === 'undefined') {
        setState({ visible: true, order: 0 });
        return;
      }

      targets.set(node, { group, listener: (order) => setState({ visible: true, order }) });
      getObserver().observe(node);

      return () => {
        targets.delete(node);
        observer?.unobserve(node);
      };
    },
    [group]
  );

  return { ref, ...state };
}
