<script setup lang="ts">
import { LngLat, setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import routeGeoJSON from '~/test-data/lugano-zurich.json'
import type { FeatureCollection } from 'geojson'

setWorkerUrl(workerUrl)

const colorMode = useColorMode()

const { itinerary, fitBounds, showItinerary, clear } = useMapLayers()

// Load default route on first mount if none is set
if (!itinerary.value) {
  showItinerary(routeGeoJSON as FeatureCollection)
}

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
      :bounds="fitBounds ?? undefined"
      :fit-bounds-options="{ padding: 80, maxZoom: 13 }"
      :center="center"
      :zoom="zoom"
    >
      <MglNavigationControl />
      <ItineraryLayer
        :itinerary="itinerary"
      />

      <MglCustomControl class="border-0 maplibregl-ctrl">
        <div
          class="flex flex-col gap-1.5 p-2 rounded-sm bg-primary"
        >
          <UButton
            icon="i-lucide-route"
            size="xs"
            color="primary"
            variant="solid"
            @click="showItinerary(routeGeoJSON as FeatureCollection)"
          >
            Show Itinerary
          </UButton>
          <UButton
            icon="i-lucide-erase"
            size="xs"
            color="secondary"
            variant="soft"
            @click="clear"
          >
            Clear
          </UButton>
        </div>
      </MglCustomControl>
    </MglMap>
  </ClientOnly>
</template>
