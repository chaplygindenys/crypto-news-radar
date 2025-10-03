import { defaultJobOpts, queues } from './queue.js';
import { RssSource } from './types.js';

export async function scheduleSources(sources: RssSource[]) {
  for (const s of sources.filter((x) => x.enabled)) {
    await queues.ingest.add(
      `rss:${s.name}`,
      { source: s },
      { ...defaultJobOpts, repeat: { every: s.intervalSec * 1000 } },
    );
  }
}
