export class FetchError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, opts: { status: number; data?: unknown }) {
    super(message);
    this.name = 'FetchError';
    this.status = opts.status;
    this.data = opts.data;
  }
}

type FetchJsonOptions = Omit<RequestInit, 'body'> & {
  timeoutMs?: number;
  /**
   * If you pass an object, it will be JSON.stringified and content-type set.
   * You can also pass FormData/Blob/string/etc directly.
   */
  body?: unknown;
};

async function parseBody(res: Response): Promise<unknown> {
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return await res.json().catch(() => ({}));
  }
  return await res.text().catch(() => '');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export async function fetchJson<T>(input: string, options: FetchJsonOptions = {}): Promise<T> {
  const { timeoutMs, headers, body, ...init } = options;

  const controller = new AbortController();
  const timeoutId =
    typeof timeoutMs === 'number' && timeoutMs > 0
      ? setTimeout(() => controller.abort(), timeoutMs)
      : null;

  try {
    const finalHeaders = new Headers(headers);
    let finalBody: BodyInit | undefined = undefined;

    if (body !== undefined && body !== null) {
      if (body instanceof FormData) {
        finalBody = body;
        // Let the browser set multipart boundary
      } else if (typeof body === 'string' || body instanceof Blob || body instanceof ArrayBuffer) {
        finalBody = body as BodyInit;
      } else {
        finalBody = JSON.stringify(body);
        if (!finalHeaders.has('content-type')) {
          finalHeaders.set('content-type', 'application/json');
        }
      }
    }

    const res = await fetch(input, {
      ...init,
      headers: finalHeaders,
      body: finalBody,
      signal: controller.signal
    });

    const data = await parseBody(res);

    if (!res.ok) {
      const message =
        (isRecord(data) && typeof data.error === 'string' && data.error) ||
        (isRecord(data) && typeof data.message === 'string' && data.message) ||
        `HTTP ${res.status}: ${res.statusText}`;
      throw new FetchError(String(message), { status: res.status, data });
    }

    return data as T;
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

