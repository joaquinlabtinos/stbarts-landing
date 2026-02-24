import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useState } from 'react'

export function Home() {
  const navigate = useNavigate()
  const [checkIn, setCheckIn]   = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests]     = useState('')

  const today = new Date().toISOString().split('T')[0]
  const minCheckOut = checkIn || today

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (checkIn)  params.set('checkIn', checkIn)
    if (checkOut) params.set('checkOut', checkOut)
    if (guests)   params.set('guests', guests)
    navigate(`/catalog?${params.toString()}`)
  }

  const heroImage = '/assets/villanet-login.jpg'

  return (
    <div className="min-h-screen">

      {/* HERO */}
      <section className="relative h-[92vh] flex items-center justify-center overflow-hidden">

        {/* Imagen de fondo */}
        <img
          src={heroImage}
          alt="St. Barts luxury villa"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay degradado */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />

        {/* Contenido */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-white/70 mb-4">
            St. Barthélemy · French West Indies
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-none">
            Villa Rentals<br />
            <span className="italic font-bold">in St. Barts</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto font-normal">
            Curated luxury villas, vetted property managers,<br className="hidden md:block" /> exceptional Caribbean stays.
          </p>

          {/* Search bar */}
          <div className="bg-white rounded-2xl p-2 flex flex-col md:flex-row items-stretch md:items-center gap-2 max-w-2xl mx-auto shadow-2xl">
            <div className="flex flex-col flex-1 px-3 py-1">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Check in</span>
              <input
                type="date"
                value={checkIn}
                min={today}
                onChange={e => setCheckIn(e.target.value)}
                className="text-sm text-neutral-900 bg-transparent focus:outline-none"
              />
            </div>

            <div className="hidden md:block w-px h-10 bg-neutral-200" />

            <div className="flex flex-col flex-1 px-3 py-1">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Check out</span>
              <input
                type="date"
                value={checkOut}
                min={minCheckOut}
                onChange={e => setCheckOut(e.target.value)}
                className="text-sm text-neutral-900 bg-transparent focus:outline-none"
              />
            </div>

            <div className="hidden md:block w-px h-10 bg-neutral-200" />

            <div className="flex flex-col flex-1 px-3 py-1">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Guests</span>
              <input
                type="number"
                min={1}
                max={30}
                placeholder="Add guests"
                value={guests}
                onChange={e => setGuests(e.target.value)}
                className="text-sm text-neutral-900 bg-transparent focus:outline-none placeholder:text-neutral-400"
              />
            </div>

            <button
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all duration-200 whitespace-nowrap"
            >
              <Search size={16} />
              Search Villas
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs tracking-widest uppercase">Explore</span>
          <div className="w-px h-8 bg-white/30 animate-pulse" />
        </div>
      </section>

      {/* SECCIÓN INFERIOR — CTA */}
      <section className="bg-white py-20 px-4 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-neutral-400 mb-3">
          Curated by VillaNet
        </p>
        <h2 className="text-3xl md:text-4xl font-black text-neutral-900 mb-4">
          The finest villas in<br />St. Barthélemy
        </h2>
        <p className="text-neutral-500 max-w-md mx-auto mb-8">
          Every villa is hand-selected and managed by vetted property managers. 
          No surprises, just exceptional stays.
        </p>
        <button
          onClick={() => navigate('/catalog')}
          className="bg-neutral-900 hover:bg-neutral-700 text-white font-bold px-8 py-3 rounded-xl transition-all duration-200"
        >
          Browse all villas
        </button>
      </section>

    </div>
  )
}