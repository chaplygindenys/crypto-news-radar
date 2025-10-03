import { Worker } from 'bullmq';
import { redis } from './lib/redis.js';
import { logger } from './logger.js';

new Worker(
  'process',
  async (job) => {
    // Placeholder for enrichment (topics/entities/sentiment) and DB storage.
    const item = job.data.item;
    logger.info({ title: item.title, url: item.canonicalUrl, source: item.source }, 'processed');
  },
  { connection: redis, concurrency: 10 },
);
