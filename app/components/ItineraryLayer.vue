<script setup lang="ts">
import type { FeatureCollection } from 'geojson'

defineProps<{
  itinerary: FeatureCollection | null
}>()

// Empty FeatureCollection so the source stays mounted but draws nothing
const emptyItinerary: FeatureCollection = {
  type: 'FeatureCollection',
  features: [],
}

const colorMode = useColorMode()

const isDark = computed(() => colorMode.value === 'dark')

const lineCasePaint = computed(() => ({
  'line-color': isDark.value ? '#0f172a' : '#ffffff',
  'line-width': 7,
  'line-opacity': 0.55,
}))

const linePaint = computed(() => ({
  'line-color': isDark.value ? '#e2e8f0' : '#1e293b',
  'line-width': 3,
  'line-opacity': 0.95,
}))

const lineLayout = { 'line-cap': 'round', 'line-join': 'round' } as const
</script>

<template>
  <MglGeoJsonSource
    source-id="route"
    :data="itinerary ?? emptyItinerary"
  >
    <MglLineLayer
      layer-id="route-line-casing"
      :paint="lineCasePaint"
      :layout="lineLayout"
    />
    <MglLineLayer
      layer-id="route-line"
      :paint="linePaint"
      :layout="lineLayout"
    />
  </MglGeoJsonSource>
</template>
