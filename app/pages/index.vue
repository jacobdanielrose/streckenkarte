<template>
  <ClientOnly>
    <MglMap
      height="calc(100vh - var(--ui-header-height))"
      width="100%"
      :map-style="style"
      :center="center"
      :zoom="zoom"
    >
      <MglNavigationControl />
    </MglMap>
  </ClientOnly>
</template>

<script setup lang="ts">
import { setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

setWorkerUrl(workerUrl)

const colorMode = useColorMode()

const style = computed(() =>
  colorMode.value === 'dark'
    ? 'https://tiles.openfreemap.org/styles/dark'
    : 'https://tiles.openfreemap.org/styles/liberty',
)

const center = [8.9702, 46.0047]
const zoom = 14
</script>
