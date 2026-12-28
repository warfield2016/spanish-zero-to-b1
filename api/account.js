// Create an account, sign in, sign out, reset a password, delete an account.
import { kv } from './_kv.js';
import { makeAccount } from './_account.js';

export const { POST } = makeAccount({ kv });
