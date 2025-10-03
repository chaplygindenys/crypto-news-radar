import { htmlToText } from 'html-to-text';
import { NormalizedItem, RawItem } from './types.js';


export function normalize(raw: RawItem): NormalizedItem {
const canonicalUrl = canonicalize(raw.url);
const text = normalizeText(raw.content || raw.title);
return { ...raw, canonicalUrl, text };
}


function canonicalize(url: string): string {
try {
const u = new URL(url);
u.hash = '';
u.searchParams.sort();
return u.toString();
} catch {
return url;
}
}


function normalizeText(htmlOrText: string): string {
try {
return htmlToText(htmlOrText, { selectors: [{ selector: 'a', options: { ignoreHref: true } }] }).trim();
} catch {
return htmlOrText.trim();
}
}
