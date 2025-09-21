// export const apiConfig = {
//   baseUrl: import.meta.env.VITE_API_URL || "http://localhost:3001/api",
// };
export const apiConfig = { baseUrl: "/api" }; // ← change from http://localhost:3001/api

async function request(path: string, options?: RequestInit) {
  const res = await fetch(`${apiConfig.baseUrl}${path}`, {
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    ...options,
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(t || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  get: request,
  post: (path: string, body: unknown) =>
    request(path, { method: "POST", body: JSON.stringify(body) }),
  patch: (path: string, body: unknown) =>
    request(path, { method: "PATCH", body: JSON.stringify(body) }),
  del: (path: string) => request(path, { method: "DELETE" }),
};
