export default function About() {
  return (
    <section id="about" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold">About</h2>
        <p className="mt-4 text-gray-700 leading-relaxed">
          EV Charger Locator is a frontend-only MVP built with React, Tailwind CSS, and Leaflet. It fetches
          real charging stations in Kerala from the Open Charge Map API and shows distance from your
          location. This MVP focuses on map visualization, search, and filters, plus an optional local-only
          admin panel for demo data.
        </p>
      </div>
    </section>
  )
}
