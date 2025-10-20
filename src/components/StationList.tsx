import { useChargers } from '../context/ChargerContext'
import type { ChargerStatus, ChargerType } from '../types'

const typeOptions: (ChargerType | 'All')[] = ['All', 'Fast', 'Normal', 'Unknown']
const statusOptions: (ChargerStatus | 'All')[] = ['All', 'Operational', 'Free', 'Busy', 'Unknown']

export default function StationList() {
  const { filtered, filters, setFilters, loading, error, refresh, userLocation, setUserLocation } = useChargers()
  const total = filtered.length

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-2 gap-2 mb-3">
        <input
          className="border rounded px-2 py-1 col-span-2"
          placeholder="Search by name or address"
          value={filters.query}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilters({ query: e.target.value })}
        />
  <select className="border rounded px-2 py-1" value={filters.type} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilters({ type: e.target.value as any })}>
          {typeOptions.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          className="border rounded px-2 py-1"
          value={filters.status}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilters({ status: e.target.value as any })}
        >
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div className="col-span-2 flex items-center gap-2">
          <input
            type="range"
            min={1}
            max={250}
            step={1}
            className="w-full"
            value={filters.maxDistanceKm ?? 250}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilters({ maxDistanceKm: Number(e.target.value) })}
          />
          <span className="text-xs w-14 text-right">{filters.maxDistanceKm ?? 250} km</span>
        </div>
        <select className="border rounded px-2 py-1" value={(filters as any).sortBy ?? 'distance'} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilters({ sortBy: e.target.value as any })}>
          <option value="distance">Sort: Distance</option>
          <option value="status">Sort: Status</option>
          <option value="power">Sort: Power (desc)</option>
        </select>
        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={(filters as any).onlyInView ?? false} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilters({ onlyInView: e.target.checked })} />
          Only in view
        </label>
        <button className="border rounded px-2 py-1" onClick={() => refresh()} disabled={loading}>
          Refresh
        </button>
      </div>

      <div className="text-xs text-gray-600 mb-2">
        {userLocation ? (
          <div>
            Selected location: {userLocation.lat.toFixed(3)}, {userLocation.lng.toFixed(3)}{' '}
            <button className="underline ml-2" onClick={() => setUserLocation(undefined)}>
              clear
            </button>
          </div>
        ) : (
          <div>Tip: click on the map to set your location</div>
        )}
      </div>
      <div className="text-xs text-gray-600 mb-2">Showing {total} station(s)</div>

      {error && <div className="text-red-600 text-sm mb-2">{error}</div>}
      {loading && <div className="text-sm">Loading chargers…</div>}

      <ul className="divide-y overflow-auto">
        {filtered.map((s) => (
          <li key={s.id} className="py-3">
            <div className="font-medium">{s.title}</div>
            <div className="text-xs text-gray-600">{s.address}</div>
            <div className="text-xs mt-1 flex gap-2">
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">{s.type}</span>
              <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-700">{s.status}</span>
              {typeof s.distanceKm === 'number' && <span>{s.distanceKm.toFixed(1)} km</span>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
