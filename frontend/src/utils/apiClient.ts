export const apiClient = {
  async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };

    const res = await fetch(path, {
      ...options,
      headers,
    });

    if (!res.ok) {
      let message = 'Request failed';
      try {
        const data = (await res.json()) as { message?: string };
        if (data.message) message = data.message;
      } catch {
        // ignore
      }
      throw new Error(message);
    }

    if (res.status === 204) {
      // @ts-expect-error allow void
      return null;
    }

    return (await res.json()) as T;
  },

  get<T>(path: string, options: RequestInit = {}) {
    return this.request<T>(path, { ...options, method: 'GET' });
  },

  post<T>(path: string, body?: unknown, options: RequestInit = {}) {
    return this.request<T>(path, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  patch<T>(path: string, body?: unknown, options: RequestInit = {}) {
    return this.request<T>(path, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  },
};

