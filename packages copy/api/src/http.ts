import { ENV } from "@car/config";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export async function http<T>(
  path: string,
  options: {
    method?: HttpMethod;
    headers?: Record<string, string>;
    body?: unknown;
    search?: Record<string, string | number | boolean | undefined>;
  } = {}
): Promise<T> {
  const url = new URL(path, ENV.API_URL);
  if (options.search) {
    Object.entries(options.search).forEach(([k, v]) => {
      if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    });
  }

  const res = await fetch(url.toString(), {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    body:
      options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(
      `HTTP ${res.status} ${res.statusText} for ${url.toString()} :: ${text}`
    );
  }

  // If no content
  if (res.status === 204) return undefined as unknown as T;

  return (await res.json()) as T;
}
