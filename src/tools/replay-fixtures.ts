import { fingerprint, isDuplicateAndRemember } from '../deduper.js';
import { normalize } from '../normalizer.js';

const samples = [
  { url: 'https://example.com/a', title: 'Bitcoin ETF approved', source: 'sample' },
  { url: 'https://example.com/b', title: 'Bitcoin ETF approved!', source: 'sample' },
];

(async () => {
  for (const r of samples) {
    const n = normalize(r as any);
    const fp = fingerprint(n);
    const dup = await isDuplicateAndRemember(fp);
    console.log(n.title, 'duplicate?', dup);
  }
  process.exit(0);
})();
