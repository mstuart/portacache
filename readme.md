<div align="center">
  <img
    src="docs/assets/logo.svg"
    alt="portacache — Portable in-memory key-value cache with TTL support"
    width="720"
  >
</div>

<p align="center">
  <strong>Portable in-memory key-value cache with TTL support</strong>
</p>

<p align="center">
  <a href="https://github.com/mstuart/portacache/actions/workflows/main.yml"
    ><img
      src="https://github.com/mstuart/portacache/actions/workflows/main.yml/badge.svg"
      alt="CI"
    ></a
  >
  <a href="LICENSE"
    ><img
      src="https://img.shields.io/badge/license-MIT-blue.svg"
      alt="License: MIT"
    ></a
  >
  <a href="https://www.npmjs.com/package/portacache"
    ><img src="https://img.shields.io/npm/v/portacache?label=npm" alt="npm"></a
  >
  <img
    src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg"
    alt="Node 20+"
  >
  <a href="https://deepwiki.com/mstuart/portacache"
    ><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a
  >
  <a href="https://socket.dev/npm/package/portacache"
    ><img
      src="https://socket.dev/api/badge/npm/package/portacache"
      alt="Socket"
    ></a
  >
</p>

---

## Install

```sh
npm install portacache
```

## Usage

```js
import createCache from "portacache";

const cache = createCache({ ttl: 5000 });

await cache.set("user", { name: "Alice" });

await cache.get("user");
//=> {name: 'Alice'}

await cache.has("user");
//=> true

await cache.delete("user");
//=> true

await cache.clear();
```

## API

### createCache(options?)

Returns a cache instance with `get`, `set`, `has`, `delete`, `clear`, and `prune` methods. All methods are async and return promises.

In TypeScript, use `createCache<Value>()` to constrain stored values and get a typed result (including `undefined` for a missing or expired entry). The default value type remains `unknown`. If a stored value is a promise, `get` resolves to its awaited value.

#### options

Type: `object`

##### backend

Type: `'auto' | 'memory'`\
Default: `'auto'`

Both supported values, `'auto'` and `'memory'`, currently use an in-memory Map
store. Each cache instance has its own store; entries are not persisted across
instances or process restarts.

##### ttl

Type: `number`

Default TTL in milliseconds for cache entries.

### cache.get(key)

Returns the cached value, or `undefined` if not found or expired.
An explicitly stored `undefined` also returns `undefined`; use `has`
to distinguish a present entry from an absent or expired one.
If a stored promise rejects, `get` rejects with the same reason. The entry
remains in the cache until it expires, is removed, or is overwritten.

### cache.set(key, value, ttl?)

Store a value in the cache. Optionally pass a per-entry `ttl` in milliseconds that overrides the default.
For a native promise from the current runtime realm, the cache observes rejection
when storing it so a later `get` can report the original error.

### cache.has(key)

Returns `true` if the key exists and has not expired.

### cache.delete(key)

Delete a key from the cache. Returns `true` if the key was deleted.

### cache.clear()

Clear all entries from the cache.

### cache.prune()

Remove all expired entries and return the number removed. Expiry cleanup is otherwise lazy: `get` and `has` remove an expired entry only when that key is read. Call `prune` periodically to release expired values for keys that are no longer queried.

## Related

- [is-runtime](https://github.com/mstuart/is-runtime) - Detect the current JavaScript runtime environment

## License

MIT
