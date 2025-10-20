export default function HowItWorks() {
  const steps = [
    { title: 'Select or allow location access', icon: '📍' },
    { title: 'View chargers on map/list', icon: '🗺️' },
    { title: 'Click for details & distance', icon: 'ℹ️' },
  ]
  return (
    <section id="how" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold">How It Works</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-xl border bg-white p-6">
              <div className="text-4xl">{s.icon}</div>
              <div className="mt-2 text-sm text-gray-500">Step {i + 1}</div>
              <div className="font-medium">{s.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
