// Verifies the token Cloudflare Access adds to every request (Cf-Access-Jwt-Assertion)
// and returns the signed-in email, or null if the token is not valid for this app.

type Jwk = JsonWebKey & { kid: string }

let cachedKeys: { domain: string; keys: Jwk[]; fetchedAt: number } | null = null

async function getKeys(teamDomain: string): Promise<Jwk[]> {
  if (cachedKeys && cachedKeys.domain === teamDomain && Date.now() - cachedKeys.fetchedAt < 60 * 60 * 1000) {
    return cachedKeys.keys
  }
  const res = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`)
  if (!res.ok) throw new Error(`Could not load Access keys (${res.status})`)
  const { keys } = (await res.json()) as { keys: Jwk[] }
  cachedKeys = { domain: teamDomain, keys, fetchedAt: Date.now() }
  return keys
}

function base64UrlDecode(input: string): Uint8Array {
  const base64 = input.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(input.length / 4) * 4, '=')
  return Uint8Array.from(atob(base64), (ch) => ch.charCodeAt(0))
}

export async function verifyAccessJwt(token: string, teamDomain: string, audience: string): Promise<string | null> {
  const parts = token.split('.')
  if (parts.length !== 3) return null
  const [headerB64, payloadB64, signatureB64] = parts

  const header = JSON.parse(new TextDecoder().decode(base64UrlDecode(headerB64))) as { kid?: string; alg?: string }
  if (header.alg !== 'RS256' || !header.kid) return null

  const jwk = (await getKeys(teamDomain)).find((k) => k.kid === header.kid)
  if (!jwk) return null

  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'])
  const valid = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    key,
    base64UrlDecode(signatureB64),
    new TextEncoder().encode(`${headerB64}.${payloadB64}`),
  )
  if (!valid) return null

  const payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(payloadB64))) as {
    aud?: string | string[]
    exp?: number
    iss?: string
    email?: string
  }
  const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud]
  if (!audiences.includes(audience)) return null
  if (!payload.exp || payload.exp * 1000 < Date.now()) return null
  if (payload.iss !== `https://${teamDomain}`) return null
  return payload.email ?? null
}
