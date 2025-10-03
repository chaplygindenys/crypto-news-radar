// scripts/check-redis.ts

import { redis } from "./redis.js";

redis.on('error', console.error);
await redis.connect();
console.log('PING =>', await redis.ping());
await redis.quit();
