export type ChargerStatus = 'Operational' | 'Unknown' | 'Busy' | 'Free'
export type ChargerType = 'Fast' | 'Normal' | 'Unknown'

export interface Station {
  id: number
  title: string
  address: string
  latitude: number
  longitude: number
  status: ChargerStatus
  type: ChargerType
  distanceKm?: number
  source?: 'ocm' | 'local'
  connectors?: Array<{
    title?: string
    powerKW?: number | null
    levelTitle?: string
  }>
}

// Minimal Open Charge Map types used
export interface OCMConnectionType {
  Title?: string
}
export interface OCMStatusType {
  IsOperational?: boolean
  Title?: string
}
export interface OCMAddressInfo {
  Title?: string
  AddressLine1?: string
  Town?: string
  StateOrProvince?: string
  Postcode?: string
  Country?: { ISOCode?: string }
  Latitude?: number
  Longitude?: number
}
export interface OCMConnection {
  ConnectionType?: OCMConnectionType
  Level?: { Comments?: string; Title?: string }
  PowerKW?: number | null
}
export interface OCMItem {
  ID: number
  AddressInfo: OCMAddressInfo
  StatusType?: OCMStatusType
  Connections?: OCMConnection[]
}
