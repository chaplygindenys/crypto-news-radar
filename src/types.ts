export type RawItem = {
url: string;
title: string;
source: string;
publishedAt?: string;
content?: string;
};


export type NormalizedItem = RawItem & {
canonicalUrl: string;
text: string;
};


export type RssSource = { name: string; url: string; intervalSec: number; enabled: boolean };
export type Allowlist = { rss: RssSource[] };
