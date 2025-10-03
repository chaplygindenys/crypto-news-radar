import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { logger } from './logger.js';
import { createQueueEvents } from './queue.js';
import { scheduleSources } from './scheduler.js';
import { Allowlist } from './types.js';
import './worker.ingest.js';
import './worker.process.js';

async function main() {
  createQueueEvents();
  const allowlist: Allowlist = JSON.parse(await readFile('SOURCE_ALLOWLIST.json', 'utf8'));
  await scheduleSources(allowlist.rss);
  logger.info('Ingestion worker started.');
}

main().catch((e) => {
  logger.error(e, 'fatal');
  process.exit(1);
});
