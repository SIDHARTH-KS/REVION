import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background: dark gradient with subtle image overlay */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b1220]" />
        {/* Optional background image with low opacity overlay; replace URL if you have a brand image */}
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=1600&auto=format&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-gray-300/80">Live Charger Access</div>
            <h1 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight text-white">
              Locate EV chargers across Kerala
            </h1>
            <p className="mt-4 text-lg text-gray-300 max-w-xl">
              Transform your trips: find real charging stations, check connector details and plan with precise distance
              from your location.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/map"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#ef4444] text-white hover:bg-[#dc2626] transition"
              >
                Explore Chargers
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            {/* Visual placeholder; can be replaced with a product shot / map mock */}
            <div className="h-72 rounded-xl bg-white/5 ring-1 ring-white/10 flex items-center justify-center">
              <div className="text-6xl">🗺️</div>
            </div>
          </div>
        </div>

        {/* Benefits row */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 text-white/90">
          <Benefit title="Real data" subtitle="Open Charge Map" icon="⚡" />
          <Benefit title="Distance" subtitle="Haversine precise" icon="📏" />
          <Benefit title="24/7 access" subtitle="Map anywhere" icon="🕒" />
          <Benefit title="Free to use" subtitle="No login required" icon="✅" />
        </div>
      </div>
    </section>
  )
}

function Benefit({ title, subtitle, icon }: { title: string; subtitle: string; icon: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-xl">{icon}</div>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-gray-300">{subtitle}</div>
      </div>
    </div>
  )
}
