import { Popup } from 'react-leaflet'
import type { Station } from '../types'
import { useChargers } from '../context/ChargerContext'

export default function ChargerPopup({ s }: { s: Station }) {
  const { userLocation } = useChargers()
  const dest = `${s.latitude},${s.longitude}`
  const origin = userLocation ? `${userLocation.lat},${userLocation.lng}` : undefined
  const gmapsUrl = origin
    ? `https://www.google.com/maps/dir/${encodeURIComponent(origin)}/${encodeURIComponent(dest)}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest)}`
  return (
    <Popup>
      <div className="text-sm">
        <div className="font-semibold">{s.title}</div>
        <div className="text-gray-600">{s.address}</div>
        <div className="mt-1 flex flex-wrap gap-2">
          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">{s.type}</span>
          <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-700">{s.status}</span>
          {typeof s.distanceKm === 'number' && (
            <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700">{s.distanceKm.toFixed(1)} km</span>
          )}
        </div>
        {s.connectors && s.connectors.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {s.connectors.slice(0, 4).map((c, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-purple-100 text-purple-700 text-xs">
                {c.title || 'Connector'}{c.powerKW ? ` • ${c.powerKW} kW` : ''}
              </span>
            ))}
            {s.connectors.length > 4 && (
              <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs">+{s.connectors.length - 4} more</span>
            )}
          </div>
        )}
        <a
          className="inline-block mt-2 text-xs underline text-blue-700 hover:text-blue-800"
          href={gmapsUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          Directions
        </a>
      </div>
    </Popup>
  )
}
