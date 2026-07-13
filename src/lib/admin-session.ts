// Signed session token using Web Crypto (works in both the Node.js and
// Edge runtimes, so it's safe to use from middleware without extra config).
const encoder = new TextEncoder();
const decoder = new TextDecoder();

export const ADMIN_SESSION_COOKIE = "admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

async function getKey() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not set");
  }
  return crypto.subtle.importKey(
    "raw",
    toArrayBuffer(encoder.encode(secret)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

function bytesToBase64url(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let binary = "";
  arr.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64urlToBytes(value: string): Uint8Array {
  const b64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

export async function createSessionToken(email: string): Promise<string> {
  const payload = JSON.stringify({ email, exp: Date.now() + SESSION_TTL_SECONDS * 1000 });
  const key = await getKey();
  const signature = await crypto.subtle.sign("HMAC", key, toArrayBuffer(encoder.encode(payload)));
  return `${bytesToBase64url(encoder.encode(payload))}.${bytesToBase64url(signature)}`;
}

export async function verifySessionToken(token: string | undefined | null): Promise<{ email: string } | null> {
  if (!token) return null;
  const [payloadPart, sigPart] = token.split(".");
  if (!payloadPart || !sigPart) return null;

  try {
    const key = await getKey();
    const payloadBytes = base64urlToBytes(payloadPart);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      toArrayBuffer(base64urlToBytes(sigPart)),
      toArrayBuffer(payloadBytes)
    );
    if (!valid) return null;

    const payload = JSON.parse(decoder.decode(payloadBytes)) as { email: string; exp: number };
    if (typeof payload.exp !== "number" || Date.now() > payload.exp) return null;
    return { email: payload.email };
  } catch {
    return null;
  }
}
