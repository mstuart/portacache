import { expectError, expectType } from "tsd";
import type { Cache } from "./index.js";
import createCache from "./index.js";

const cache = createCache();
expectType<Cache>(cache);

const cacheWithOptions = createCache({ backend: "memory", ttl: 5000 });
expectType<Cache>(cacheWithOptions);

expectType<Promise<unknown>>(cache.get("key"));
expectType<Promise<void>>(cache.set("key", "value"));
expectType<Promise<void>>(cache.set("key", "value", 1000));
expectType<Promise<boolean>>(cache.has("key"));
expectType<Promise<boolean>>(cache.delete("key"));
expectType<Promise<void>>(cache.clear());
expectType<Promise<number>>(cache.prune());

expectError(createCache({ backend: "invalid" }));

const typedCache = createCache<number>();
expectType<Cache<number>>(typedCache);
expectType<Promise<number | undefined>>(typedCache.get("key"));
expectType<Promise<void>>(typedCache.set("key", 42));
expectError(typedCache.set("key", "wrong value type"));

const promiseCache = createCache<Promise<number>>();
expectType<Promise<number | undefined>>(promiseCache.get("key"));
expectType<Promise<void>>(promiseCache.set("key", Promise.resolve(42)));
