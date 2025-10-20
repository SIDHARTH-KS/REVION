export default function Features() {
  const items = [
    { title: 'Interactive Map', desc: 'Explore chargers across Kerala on a fast, responsive map.', icon: '🗺️' },
    { title: 'Distance Calculation', desc: 'See precise distance from your selected location.', icon: '📏' },
    { title: 'Filter & Search', desc: 'Find chargers by type, status, or distance quickly.', icon: '🔎' },
  ]
  return (
    <section id="features" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold">Features</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {items.map((it) => (
            <div key={it.title} className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="text-4xl">{it.icon}</div>
              <h3 className="mt-3 font-semibold text-lg">{it.title}</h3>
              <p className="text-gray-600 mt-2">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
