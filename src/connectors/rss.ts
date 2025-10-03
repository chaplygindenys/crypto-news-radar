import Parser from 'rss-parser';
import { RawItem, RssSource } from '../types.js';


const parser = new Parser({ timeout: 10000 });


export async function fetchRss(source: RssSource): Promise<RawItem[]> {
const feed = await parser.parseURL(source.url);
const items = (feed.items || []).slice(0, 30).map((it) => ({
url: it.link || '',
title: it.title || '',
source: feed.title || source.name,
publishedAt: (it as any).isoDate || (it as any).pubDate || undefined,
content: (it.content as string) || (it.contentSnippet as string) || undefined
} satisfies RawItem));
return items.filter((x) => x.url && x.title);
}

