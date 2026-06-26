export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden bg-neutral-950">
      {/* Background video accent */}
      <div className="absolute inset-0 opacity-15">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover">
          <source src="/videos/video2.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-neutral-950" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-px bg-yellow-600" />
              <span className="text-yellow-600 text-xs tracking-[0.4em] uppercase">Notre Philosophie</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
              Fait pour
              <br />
              <em className="text-yellow-400">l'excellence</em>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Chez Élégance, nous croyons que chaque costume raconte une histoire.
              Nos vestes ne sont pas simplement des vêtements — ce sont des affirmations.
              Un choix de celui qui ne veut pas passer inaperçu.
            </p>
            <p className="text-gray-400 leading-relaxed mb-10">
              Chaque pièce est sélectionnée avec soin, chaque couleur choisie pour
              son impact. Du vert émeraude à l'ambre doré, nos costumes habillent
              les hommes qui font une différence.
            </p>

            <div className="grid grid-cols-3 gap-6">
              {[
                { num: '500+', label: 'Clients Satisfaits' },
                { num: '50+', label: 'Pièces Exclusives' },
                { num: '100%', label: 'Qualité Garantie' },
              ].map((stat) => (
                <div key={stat.label} className="border-l border-yellow-800 pl-4">
                  <div className="text-yellow-400 text-2xl font-light">{stat.num}</div>
                  <div className="text-gray-600 text-xs tracking-wider uppercase mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Images collage */}
          <div className="grid grid-cols-2 gap-3 h-96 md:h-[500px]">
            <div className="overflow-hidden">
              <img
                src="/photos/photo_2026-06-26_16-48-05.jpg"
                alt="Costume élégant"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="grid grid-rows-2 gap-3">
              <div className="overflow-hidden">
                <img
                  src="/photos/photo_2026-06-26_16-47-56.jpg"
                  alt="Veste prestige"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="overflow-hidden">
                <img
                  src="/photos/photo_2026-06-26_16-48-29.jpg"
                  alt="Costume cérémonie"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
