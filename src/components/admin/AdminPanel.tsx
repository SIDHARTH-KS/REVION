import { useState } from 'react'
import { useChargers } from '../../context/ChargerContext'
import type { ChargerStatus, ChargerType } from '../../types'

export default function AdminPanel() {
  const { addLocalStation, stations, toggleLocalStatus } = useChargers()
  const [form, setForm] = useState({
    title: '',
    address: '',
    latitude: '',
    longitude: '',
    type: 'Normal' as ChargerType,
    status: 'Free' as ChargerStatus,
  })

  const add = () => {
    const lat = Number(form.latitude)
    const lng = Number(form.longitude)
    if (!form.title || !form.address || isNaN(lat) || isNaN(lng)) return
    addLocalStation({
      title: form.title,
      address: form.address,
      latitude: lat,
      longitude: lng,
      type: form.type,
      status: form.status,
    })
    setForm({ title: '', address: '', latitude: '', longitude: '', type: 'Normal', status: 'Free' })
  }

  return (
    <section className="mt-4 border rounded-lg p-4 bg-white">
      <h3 className="font-semibold">Admin Panel (Demo)</h3>
      <div className="mt-3 grid md:grid-cols-6 gap-2">
  <input className="border rounded px-2 py-1" placeholder="Title" value={form.title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, title: e.target.value })} />
  <input className="border rounded px-2 py-1 md:col-span-2" placeholder="Address" value={form.address} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, address: e.target.value })} />
  <input className="border rounded px-2 py-1" placeholder="Lat" value={form.latitude} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, latitude: e.target.value })} />
  <input className="border rounded px-2 py-1" placeholder="Lng" value={form.longitude} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, longitude: e.target.value })} />
  <select className="border rounded px-2 py-1" value={form.type} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setForm({ ...form, type: e.target.value as ChargerType })}>
          {['Fast', 'Normal', 'Unknown'].map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
  <select className="border rounded px-2 py-1" value={form.status} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setForm({ ...form, status: e.target.value as ChargerStatus })}>
          {['Free', 'Busy', 'Operational', 'Unknown'].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button className="border rounded px-3 py-1 bg-gray-900 text-white" onClick={add}>Add</button>
      </div>

      <div className="mt-4 text-sm text-gray-600">Local demo stations:</div>
      <ul className="text-sm mt-2 grid md:grid-cols-2 gap-2">
        {stations.filter((s) => s.source === 'local').map((s) => (
          <li key={s.id} className="border rounded p-2 flex items-center justify-between">
            <div>
              <div className="font-medium">{s.title}</div>
              <div className="text-xs text-gray-600">{s.address}</div>
            </div>
            <button className="text-xs underline" onClick={() => toggleLocalStatus(s.id)}>toggle status</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
