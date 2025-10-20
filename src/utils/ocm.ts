import type { OCMItem, Station, ChargerStatus, ChargerType } from '../types'

// Use Vite proxy in dev to avoid CORS; fall back to direct in prod
const OCM_BASE = import.meta.env.DEV ? '/ocm/v3/poi/' : 'https://api.openchargemap.io/v3/poi/'

export async function fetchKeralaStations(apiKey?: string, maxResults = 200): Promise<Station[]> {
  const params = new URLSearchParams({
    countrycode: 'IN',
    stateorprovince: 'Kerala',
    output: 'json',
    maxresults: String(maxResults),
    compact: 'true',
    verbose: 'false'
  })
  if (apiKey) params.set('key', apiKey)
  const url = `${OCM_BASE}?${params.toString()}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`OCM fetch failed: ${res.status}`)
  const data = (await res.json()) as OCMItem[]
  return data
    .filter((it) => it.AddressInfo?.StateOrProvince?.toLowerCase() === 'kerala')
    .map(normalizeOCM)
}

export function normalizeOCM(item: OCMItem): Station {
  const addr = item.AddressInfo
  // Determine type heuristically from connections/level/power
  let type: ChargerType = 'Unknown'
  const con = item.Connections?.[0]
  const levelTitle = con?.Level?.Title?.toLowerCase() || ''
  const power = con?.PowerKW || 0
  if (levelTitle.includes('dc') || power >= 40) type = 'Fast'
  else if (levelTitle.includes('ac') || power > 0) type = 'Normal'

  let status: ChargerStatus = 'Unknown'
  if (item.StatusType?.IsOperational) status = 'Operational'

  const addressParts = [addr.AddressLine1, addr.Town, addr.StateOrProvince, addr.Postcode]
    .filter(Boolean)
    .join(', ')

  return {
    id: item.ID,
    title: addr.Title || 'EV Charger',
    address: addressParts,
    latitude: addr.Latitude || 0,
    longitude: addr.Longitude || 0,
    status,
    type,
    source: 'ocm',
    connectors: (item.Connections || []).map((c) => ({
      title: c.ConnectionType?.Title,
      powerKW: c.PowerKW ?? null,
      levelTitle: c.Level?.Title,
    })),
  }
}
