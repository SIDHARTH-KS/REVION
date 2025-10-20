import React from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents, useMap, Circle } from 'react-leaflet'
import L, { LeafletMouseEvent, DivIcon } from 'leaflet'
import ChargerPopup from './ChargerPopup'
import { useChargers } from '../context/ChargerContext'

// Fix default icon paths for Leaflet when bundling
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function MapEventsHandler(): null {
  const { setUserLocation, setMapBounds } = useChargers()
  const map = useMapEvents({
    click(e: LeafletMouseEvent) {
      setUserLocation({ lat: e.latlng.lat, lng: e.latlng.lng })
    },
    moveend() {
      const b = map.getBounds()
      setMapBounds({ north: b.getNorth(), south: b.getSouth(), east: b.getEast(), west: b.getWest() })
    },
    zoomend() {
      const b = map.getBounds()
      setMapBounds({ north: b.getNorth(), south: b.getSouth(), east: b.getEast(), west: b.getWest() })
    },
  })
  return null
}

export default function StationMap(): JSX.Element {
  const { filtered, userLocation, setUserLocation, loading, filters } = useChargers()
  const center: [number, number] = userLocation ? [userLocation.lat, userLocation.lng] : [10.1632, 76.6413] // Kerala approx
  const tileUrl = (import.meta as any).env?.VITE_MAP_TILES_URL || 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
  const attribution = (import.meta as any).env?.VITE_MAP_ATTRIBUTION ||
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  const mapRef = React.useRef<L.Map | null>(null)
  const hasFitRef = React.useRef(false)
  const [tileError, setTileError] = React.useState<string | undefined>()

  // Fit to charger results on first load
  React.useEffect(() => {
    if (!mapRef.current || hasFitRef.current) return
    if (filtered.length) {
      const bounds = L.latLngBounds(filtered.map(s => [s.latitude, s.longitude] as [number, number]))
      mapRef.current.fitBounds(bounds.pad(0.1))
      hasFitRef.current = true
    }
  }, [filtered])

  function SetMapRef() {
    const map = useMap()
    React.useEffect(() => {
      mapRef.current = map
    }, [map])
    return null
  }

  return (
    <div className="relative h-full w-full">
      <MapContainer center={center} zoom={8} className="h-full w-full rounded-lg">
        <SetMapRef />
        <TileLayer
          attribution={attribution}
          url={tileUrl}
          eventHandlers={{
            tileerror: (e) => {
              console.warn('Tile load error:', e)
              setTileError('Map tiles failed to load. Check your internet connection or tile provider URL.')
            },
          }}
        />
  <MapEventsHandler />
        {filtered.map((s) => (
          <Marker key={s.id} position={[s.latitude, s.longitude]} icon={makeMarkerIcon(s.type, s.status)}>
            <ChargerPopup s={s} />
          </Marker>
        ))}
        {userLocation && (
          <>
            <Marker position={[userLocation.lat, userLocation.lng]}>
              {/* user location marker without popup */}
            </Marker>
            {typeof (window as any) !== 'undefined' && filters.maxDistanceKm && (
              <Circle
                center={[userLocation.lat, userLocation.lng]}
                radius={filters.maxDistanceKm * 1000}
                pathOptions={{ color: '#22c55e', opacity: 0.3 }}
              />
            )}
          </>
        )}
      </MapContainer>

      {loading && (
        <div className="absolute inset-0 z-[999] flex items-center justify-center pointer-events-none">
          <div className="rounded-md bg-white/80 px-4 py-2 text-sm">Loading chargers…</div>
        </div>
      )}

      {tileError && (
        <div className="absolute left-3 bottom-3 z-[1000] bg-white/90 border shadow px-3 py-2 rounded text-xs text-red-700 max-w-[80%]">
          {tileError}
        </div>
      )}

      <button
        type="button"
        className="absolute top-3 right-3 z-[1000] bg-white/90 hover:bg-white border shadow px-3 py-2 rounded text-sm"
        onClick={() => {
          if (!navigator.geolocation) return
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const lat = pos.coords.latitude
              const lng = pos.coords.longitude
              setUserLocation({ lat, lng })
              mapRef.current?.flyTo([lat, lng], 12, { duration: 0.75 })
            },
            () => {
              // Permission denied or other error; optionally show a toast
            },
            { enableHighAccuracy: true, timeout: 5000 },
          )
        }}
      >
        Use my location
      </button>
    </div>
  )
}

function makeMarkerIcon(type: string, status: string) {
  const color = status === 'Operational' || status === 'Free' ? '#22c55e' : status === 'Busy' ? '#f97316' : '#64748b'
  const ring = type === 'Fast' ? 'box-shadow: 0 0 0 3px rgba(34,197,94,0.35);' : ''
  const html = `
    <div style="
      width: 22px; height: 22px; border-radius: 50%;
      background: ${color}; border: 2px solid white; ${ring}
    "></div>
  `
  return new DivIcon({ html, className: '', iconSize: [22, 22], iconAnchor: [11, 11] })
}
