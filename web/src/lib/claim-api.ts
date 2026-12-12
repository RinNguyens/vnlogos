// The browser side of official brand pages (/claim/): talks to worker/claim.js on the same origin (in
// `pnpm dev`, Vite proxies /api to `wrangler dev`). Nothing is kept in the browser either: the token is
// worked out again from the brand, the domain and the month whenever it is asked for.
import { ApiError } from "@/lib/sponsor-api"

export { ApiError }

export type ClaimToken = { brand: string; name: string; domain: string; domains: string[]; record: { type: "TXT"; name: string; value: string } }
export type ClaimForm = {
  brand: string; domain: string; name: string; email: string; files: string; presskit: string
  colours: string; note: string; agree: boolean; lang: string
}
export type ClaimDone = { ref: string; brand: string; domain: string; message: string }

async function post<T>(path: string, body: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
  } catch {
    throw new ApiError("network", 0)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(String(data.error || "server"), res.status)
  return data as T
}

export const claimToken = (brand: string, domain: string) => post<ClaimToken>("/api/claim/token", { brand, domain })
export const claimCheck = (brand: string, domain: string) => post<{ ok: true; brand: string; domain: string }>("/api/claim/check", { brand, domain })
export const claimSubmit = (form: ClaimForm) => post<ClaimDone>("/api/claim/submit", form)
