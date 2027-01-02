import { LngLatBounds } from 'maplibre-gl'
import type { Feature, FeatureCollection, LineString } from 'geojson'
import type { LngLatBoundsLike } from 'maplibre-gl'

export function useMapLayers() {
  const itinerary = useState<FeatureCollection | null>('map-itinerary', () => null)
  const fitBounds = useState<LngLatBoundsLike | null>('map-fit-bounds', () => null)

  function showItinerary(data: FeatureCollection) {
    itinerary.value = data

    const feature = data.features[0] as Feature<LineString> | undefined
    const coords = feature?.geometry?.coordinates as [number, number][] | undefined
    if (coords?.length) {
      const bounds = coords.reduce(
        (b, coord) => b.extend(coord),
        new LngLatBounds(coords[0], coords[0]),
      )
      fitBounds.value = bounds.toArray() as [[number, number], [number, number]]
    }
  }

  function fitTo(bounds: LngLatBoundsLike) {
    fitBounds.value = bounds
  }

  function clear() {
    itinerary.value = null
    fitBounds.value = null
  }

  return { itinerary, fitBounds, showItinerary, fitTo, clear }
}
