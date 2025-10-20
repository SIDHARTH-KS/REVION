import StationMap from '../components/StationMap'
import StationList from '../components/StationList'
import AdminPanel from '../components/admin/AdminPanel'

export default function MapPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 grid md:grid-cols-3 gap-4 min-h-[70vh]">
      <div className="md:col-span-2 h-[70vh]"><StationMap /></div>
      <div className="md:col-span-1 h-[70vh] overflow-hidden"><StationList /></div>
      <div className="md:col-span-3"><AdminPanel /></div>
    </div>
  )
}
