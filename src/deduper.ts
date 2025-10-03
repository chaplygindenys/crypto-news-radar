import crypto from 'node:crypto';
import { redis } from './lib/redis.js';
import { NormalizedItem } from './types.js';

const WINDOW_MIN = Number(process.env.DEDUP_WINDOW_MIN || 60);

export function fingerprint(item: NormalizedItem): string {
  const host = safeHost(item.canonicalUrl);
  const basis = `${item.title}\n${host}`.toLowerCase();
  return crypto.createHash('sha1').update(basis).digest('hex');
}

export async function isDuplicateAndRemember(fp: string): Promise<boolean> {
  const key = `dedup:${bucketKey()}`;
  const added = await redis.sadd(key, fp);
  await redis.expire(key, WINDOW_MIN * 60);
  return added === 0; // already existed → duplicate
}

function safeHost(u: string) {
  try {
    return new URL(u).host;
  } catch {
    return 'unknown';
  }
}

function bucketKey() {
  const now = new Date();
  const bucket = Math.floor(now.getTime() / (WINDOW_MIN * 60 * 1000));
  return `${WINDOW_MIN}m:${bucket}`;
}
