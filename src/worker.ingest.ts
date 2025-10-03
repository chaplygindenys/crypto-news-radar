import { Worker } from 'bullmq';
import { redis } from './lib/redis.js';
import { logger } from './logger.js';
import { fetchRss } from './connectors/rss.js';
import { normalize } from './normalizer.js';
import { fingerprint, isDuplicateAndRemember } from './deduper.js';
import { queues } from './queue.js';
import { RawItem, RssSource } from './types.js';


new Worker(
'ingest',
async (job) => {
const s = job.data.source as RssSource;
const t0 = Date.now();
const raws: RawItem[] = await fetchRss(s);
const normalized = raws.map(normalize);


for (const n of normalized) {
const fp = fingerprint(n);
const dup = await isDuplicateAndRemember(fp);
if (!dup) {
await queues.process.add('processItem', { item: n }, { removeOnComplete: 1000 });
}
}
logger.info({ source: s.name, tookMs: Date.now() - t0, count: normalized.length }, 'ingested');
},
{ connection: redis, concurrency: 5 }
);

