// Optional REST client for the FastAPI backend. The deployed frontend runs in DEMO MODE (localStorage)
// and does not require this. Set VITE_API_URL to point at a running backend.
const BASE = import.meta.env.VITE_API_URL as string | undefined
export const backendEnabled = Boolean(BASE)
async function req<T>(path: string, init?: RequestInit): Promise<T> {
  if (!BASE) throw new Error('Backend not configured (demo mode).')
  const r = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json' }, ...init })
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).detail ?? `Request failed (${r.status})`)
  return r.json()
}
export const api = {
  createGroup: (b: { name: string; budget: number; creator: string; creator_budget: number }) => req('/api/groups', { method: 'POST', body: JSON.stringify(b) }),
  getGroup: (code: string) => req(`/api/groups/${code}`),
  join: (code: string, b: { name: string; budget: number }) => req(`/api/groups/${code}/join`, { method: 'POST', body: JSON.stringify(b) }),
  saveMember: (code: string, id: number, b: { budget?: number; items?: Record<string, number> }) => req(`/api/groups/${code}/members/${id}`, { method: 'PUT', body: JSON.stringify(b) }),
  checkout: (code: string) => req(`/api/groups/${code}/checkout`, { method: 'POST' }),
}
