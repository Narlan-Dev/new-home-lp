import { HttpClient } from './http-client';

export type StreamStatus = 'connecting' | 'open' | 'error';

interface StreamOptions {
  onData: (data: unknown) => void;
  onStatus?: (status: StreamStatus) => void;
}

const RETRY_MS = 5000;

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const segmentsOf = (path: string) => path.split('/').filter(Boolean);

function setAt(node: unknown, segments: string[], value: unknown): unknown {
  if (!segments.length) return value ?? null;

  const copy = isObject(node) ? { ...node } : {};
  const [head, ...rest] = segments;
  const next = setAt(copy[head], rest, value);
  if (next === null) delete copy[head];
  else copy[head] = next;
  return Object.keys(copy).length ? copy : null;
}

interface StreamEventData {
  path: string;
  data: unknown;
}

const parse = (event: Event): StreamEventData | null => {
  try {
    const parsed: unknown = JSON.parse((event as MessageEvent<string>).data);
    return isObject(parsed) && typeof parsed.path === 'string' ? { path: parsed.path, data: parsed.data } : null;
  } catch {
    return null;
  }
};

export function subscribe(path: string, { onData, onStatus }: StreamOptions): () => void {
  let closed = false;
  let source: EventSource | null = null;
  let retryTimer: ReturnType<typeof setTimeout> | undefined;
  let state: unknown = null;

  const scheduleRetry = () => {
    onStatus?.('error');
    if (!closed) retryTimer = setTimeout(connect, RETRY_MS);
  };

  async function connect() {
    onStatus?.('connecting');
    state = null;

    let url: string;
    try {
      url = await HttpClient.streamUrl(path);
    } catch {
      scheduleRetry();
      return;
    }
    if (closed) return;

    const current = new EventSource(url);
    source = current;

    current.addEventListener('open', () => onStatus?.('open'));

    current.addEventListener('put', (event) => {
      const message = parse(event);
      if (!message) return;
      state = setAt(state, segmentsOf(message.path), message.data);
      onData(state);
    });

    current.addEventListener('patch', (event) => {
      const message = parse(event);
      if (!message || !isObject(message.data)) return;
      for (const [key, value] of Object.entries(message.data)) state = setAt(state, [...segmentsOf(message.path), key], value);
      onData(state);
    });

    const reconnect = () => {
      current.close();
      scheduleRetry();
    };
    current.addEventListener('auth_revoked', reconnect);
    current.addEventListener('cancel', reconnect);

    current.addEventListener('error', () => {
      onStatus?.('error');
      if (current.readyState === EventSource.CLOSED) reconnect();
    });
  }

  void connect();

  return () => {
    closed = true;
    clearTimeout(retryTimer);
    source?.close();
  };
}
