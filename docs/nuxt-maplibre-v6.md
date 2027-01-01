# Issue: nuxt-maplibre with maplibre-gl v6

## Reference

- GitHub: https://github.com/Gugustinette/nuxt-maplibre/issues/10

## Problem

`nuxt-maplibre@1.2.2` depends on `maplibre-gl@^5.15` and `@indoorequal/vue-maplibre-gl@^8.4.2`. When maplibre-gl is bumped to v6, two issues occur:

1. **Worker URL** — maplibre-gl v6 requires setting the worker URL via `setWorkerUrl()`
2. **Component version mismatch** — `@indoorequal/vue-maplibre-gl` v8.x declares `maplibre-gl@^5` as a peer, causing a nested v5 install

## Resolution

### 1. Override `@indoorequal/vue-maplibre-gl` to v9 in `package.json`

Bun uses the `overrides` field in `package.json` (same as npm) — **not** `pnpm-workspace.yaml`. Add:

```json
{
  "overrides": {
    "maplibre-gl": "6.23.1",
    "@indoorequal/vue-maplibre-gl": "9.0.1"
  }
}
```

After adding the overrides, reinstall:

```sh
bun install
```

Verify the correct versions are installed:

```sh
bun ls node_modules/maplibre-gl/package.json   # should show 6.23.1
bun ls node_modules/@indoorequal/vue-maplibre-gl/package.json  # should show 9.0.1
```

> **Note:** Bun supports both `overrides` (npm-style) and `resolutions` (Yarn-style). We use `overrides` here for clarity.

### 2. Set worker URL

In your MapView component (before the map mounts):

```ts
import { setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
setWorkerUrl(workerUrl)
```
