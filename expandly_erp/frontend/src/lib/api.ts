interface FrappeResponse<T> {
  message: T;
}

export async function api<T = unknown>(method: string): Promise<T> {
  const res = await fetch(`/api/method/${method}`, {
    credentials: "same-origin",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as FrappeResponse<T>;
  return data.message;
}
