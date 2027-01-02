<script setup lang="ts">
import { LngLat, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

setWorkerUrl(workerUrl)

const colorMode = useColorMode()

const style = computed(() =>
  colorMode.value === 'dark'
    ? 'https://tiles.openfreemap.org/styles/dark'
    : 'https://tiles.openfreemap.org/styles/liberty',
)

const center = new LngLat(8.9702, 46.0047)
const zoom = 14
</script>

<template>
  <ClientOnly>
    <MglMap
      style="width: 100%; height: 100%; position: absolute; top: 0; left: 0"
      :map-style="style"
      :center="center"
      :zoom="zoom"
    >
      <MglNavigationControl />
    </MglMap>
  </ClientOnly>
</template>
