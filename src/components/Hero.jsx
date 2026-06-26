import { useState, useEffect, useRef } from 'react'

const videos = [
  '/videos/video1.mp4',
  '/videos/video2.mp4',
  '/videos/video3.mp4',
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const videoRef = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % videos.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load()
      videoRef.current.play().catch(() => {})
    }
  }, [current])

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden">
      {/* Video background */}
      <video
        ref={videoRef}
        key={current}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videos[current]} type="video/mp4" />
      </video>

      {/* Dark overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" />

      {/* Side gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-20 max-w-4xl">
        {/* Decorative line */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-px bg-yellow-500" />
          <span className="text-yellow-400 text-xs tracking-[0.4em] uppercase">
            Nouvelle Collection 2026
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-none mb-6">
          L'Art du
          <br />
          <span className="text-yellow-400 italic">Costume</span>
        </h1>

        <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-lg">
          Chaque veste est une œuvre. Conçue pour l'homme qui sait ce qu'il veut,
          taillée pour ceux qui ne font aucun compromis sur le style.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#collection"
            className="inline-block border border-yellow-500 text-yellow-400 px-10 py-4 text-sm tracking-[0.3em] uppercase hover:bg-yellow-500 hover:text-black transition-all duration-300 text-center"
          >
            Découvrir la Collection
          </a>
          <a
            href="#about"
            className="inline-block border border-white/30 text-white/80 px-10 py-4 text-sm tracking-[0.3em] uppercase hover:border-white hover:text-white transition-all duration-300 text-center"
          >
            Notre Histoire
          </a>
        </div>
      </div>

      {/* Video dots navigation */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {videos.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 ${
              i === current
                ? 'w-8 h-1 bg-yellow-400'
                : 'w-1 h-1 bg-white/50 rounded-full'
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 right-10 flex flex-col items-center gap-2 z-10">
        <span className="text-white/40 text-xs tracking-[0.3em] uppercase writing-vertical">
          Défiler
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
