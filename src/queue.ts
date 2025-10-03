import { JobsOptions, Queue, QueueEvents } from 'bullmq';
import { redis } from './lib/redis.js';
import { logger } from './logger.js';

export const queues = {
  ingest: new Queue('ingest', { connection: redis }),
  process: new Queue('process', { connection: redis }),
};

export function createQueueEvents() {
  const events = [
    new QueueEvents('ingest', { connection: redis }),
    new QueueEvents('process', { connection: redis }),
  ];
  for (const e of events) {
    e.on('failed', ({ jobId, failedReason }) => logger.warn({ jobId, failedReason }, 'job failed'));
  }
}

export const defaultJobOpts: JobsOptions = {
  attempts: 5,
  backoff: { type: 'exponential', delay: 1000 },
};
