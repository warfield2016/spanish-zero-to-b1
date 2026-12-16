// Progress sync across devices for signed-in Farcaster users (Quick Auth).
// Needs a Redis store (Upstash, from the Vercel Marketplace): KV_REST_API_URL + KV_REST_API_TOKEN.
import { createClient } from '@farcaster/quick-auth';
import { makeHandlers } from './_core.js';

const quick = createClient();
const DOMAINS = (process.env.APP_DOMAINS || 'spanish-zero-to-b1.vercel.app,puente-a1-spanish.vercel.app').split(',').map(s => s.trim()).filter(Boolean);
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function verify(token, request) {
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase();
  const domain = DOMAINS.includes(host) ? host : DOMAINS[0];
  const p = await quick.verifyJwt({ token, domain });
  return p.sub;
}

async function kv(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

export const { POST, DELETE } = makeHandlers({ verify, kv: URL_ && TOKEN ? kv : null });
