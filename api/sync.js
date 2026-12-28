// Progress sync across devices, for Farcaster users (Quick Auth) and username accounts.
import { createClient } from '@farcaster/quick-auth';
import { makeHandlers } from './_core.js';
import { kv } from './_kv.js';

const quick = createClient();
const DOMAINS = (process.env.APP_DOMAINS || 'spanish-zero-to-b1.vercel.app,puente-a1-spanish.vercel.app').split(',').map(s => s.trim()).filter(Boolean);

async function verify(token, request) {
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase();
  const domain = DOMAINS.includes(host) ? host : DOMAINS[0];
  const p = await quick.verifyJwt({ token, domain });
  return p.sub;
}

export const { POST, DELETE } = makeHandlers({ verify, kv });
