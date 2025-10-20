import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Station, ChargerStatus, ChargerType } from '../types'
import { fetchKeralaStations } from '../utils/ocm'
import { haversineKm } from '../utils/distance'

type Filters = {
  query: string
  type: ChargerType | 'All'
  status: ChargerStatus | 'All'
  maxDistanceKm?: number
  onlyInView?: boolean
  sortBy?: 'distance' | 'status' | 'power'
}

type ChargerContextState = {
  stations: Station[]
  filtered: Station[]
  userLocation?: { lat: number; lng: number }
  mapBounds?: { north: number; south: number; east: number; west: number }
  loading: boolean
  error?: string
  filters: Filters
  setFilters: (f: Partial<Filters>) => void
  setUserLocation: (loc?: { lat: number; lng: number }) => void
  setMapBounds: (b?: { north: number; south: number; east: number; west: number }) => void
  refresh: () => Promise<void>
  addLocalStation: (s: Omit<Station, 'id' | 'source'>) => void
  toggleLocalStatus: (id: number) => void
}

const ChargerContext = createContext<ChargerContextState | undefined>(undefined)

export function ChargerProvider({ children }: { children: React.ReactNode }) {
  const [stations, setStations] = useState<Station[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>()
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number }>()
  const [mapBounds, setMapBounds] = useState<{ north: number; south: number; east: number; west: number }>()
  const [filters, setFiltersState] = useState<Filters>({ query: '', type: 'All', status: 'All' })

  const setFilters = (f: Partial<Filters>) => setFiltersState((prev: Filters) => ({ ...prev, ...f }))

  const refresh = async () => {
    try {
      setLoading(true)
      setError(undefined)
      const apiKey = import.meta.env.VITE_OCM_API_KEY as string | undefined
      const data = await fetchKeralaStations(apiKey)
      setStations((prev: Station[]) => {
        // Keep local stations
        const locals = prev.filter((s: Station) => s.source === 'local')
        return [...data, ...locals]
      })
    } catch (e: any) {
      const msg = typeof e?.message === 'string' ? e.message : 'Network error fetching chargers'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const addLocalStation = (s: Omit<Station, 'id' | 'source'>) => {
    setStations((prev: Station[]) => [{ ...s, id: Date.now(), source: 'local' }, ...prev])
  }

  const toggleLocalStatus = (id: number) => {
    setStations((prev: Station[]) =>
      prev.map((s: Station) => (s.id === id && s.source === 'local' ? { ...s, status: s.status === 'Busy' ? 'Free' : 'Busy' } : s)),
    )
  }

  useEffect(() => {
    refresh()
    // Try to get geolocation on first load
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => void 0,
        { enableHighAccuracy: true, timeout: 5000 },
      )
    }
  }, [])

  const filtered = useMemo(() => {
    const list = stations.map((s: Station) => {
      if (userLocation) {
        const d = haversineKm(userLocation.lat, userLocation.lng, s.latitude, s.longitude)
        return { ...s, distanceKm: d }
      }
      return s
    })

    let out = list
      .filter((s: Station) => (filters.type === 'All' ? true : s.type === filters.type))
      .filter((s: Station) => (filters.status === 'All' ? true : s.status === filters.status))
      .filter((s: Station) => (filters.maxDistanceKm ? (s.distanceKm ?? Infinity) <= filters.maxDistanceKm : true))
      .filter((s: Station) => {
        const q = filters.query.trim().toLowerCase()
        if (!q) return true
        return s.title.toLowerCase().includes(q) || s.address.toLowerCase().includes(q)
      })
    if (filters.onlyInView && mapBounds) {
      out = out.filter(
        (s: Station) => s.latitude <= mapBounds.north && s.latitude >= mapBounds.south && s.longitude <= mapBounds.east && s.longitude >= mapBounds.west,
      )
    }
    if (filters.sortBy === 'status') {
      const rank: Record<ChargerStatus, number> = { Operational: 0, Free: 1, Busy: 2, Unknown: 3 }
      out = out.sort((a: Station, b: Station) => (rank[a.status] ?? 99) - (rank[b.status] ?? 99))
    } else if (filters.sortBy === 'power') {
      const maxPower = (s: Station) => Math.max(0, ...(s.connectors || []).map((c) => c.powerKW || 0))
      out = out.sort((a: Station, b: Station) => maxPower(b) - maxPower(a))
    } else {
      out = out.sort((a: Station, b: Station) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity))
    }
    return out
  }, [stations, filters, userLocation, mapBounds])

  const value: ChargerContextState = {
    stations,
    filtered,
    userLocation,
    mapBounds,
    loading,
    error,
    filters,
    setFilters,
    setUserLocation,
    setMapBounds,
    refresh,
    addLocalStation,
    toggleLocalStatus,
  }

  return <ChargerContext.Provider value={value}>{children}</ChargerContext.Provider>
}

export function useChargers() {
  const ctx = useContext(ChargerContext)
  if (!ctx) throw new Error('useChargers must be used within ChargerProvider')
  return ctx
}
