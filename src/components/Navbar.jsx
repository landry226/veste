import { useState, useEffect } from 'react'

export default function Navbar({ cartCount, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-yellow-700/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col leading-none">
          <span className="text-2xl font-light tracking-[0.3em] text-yellow-400 uppercase">
            Élégance
          </span>
          <span className="text-xs tracking-[0.5em] text-gray-400 uppercase">
            Maison de Couture
          </span>
        </div>

        {/* Nav Links — desktop */}
        <ul className="hidden md:flex gap-10 text-sm tracking-[0.2em] uppercase text-gray-300">
          <li>
            <a href="#hero" className="hover:text-yellow-400 transition-colors">
              Accueil
            </a>
          </li>
          <li>
            <a href="#collection" className="hover:text-yellow-400 transition-colors">
              Collection
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-yellow-400 transition-colors">
              À Propos
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-yellow-400 transition-colors">
              Contact
            </a>
          </li>
        </ul>

        {/* Right — Cart + Hamburger */}
        <div className="flex items-center gap-4">
          {/* Cart button */}
          <button
            onClick={onCartOpen}
            className="relative flex items-center gap-2 border border-yellow-600/60 text-yellow-400 px-4 py-2 text-xs tracking-[0.2em] uppercase hover:bg-yellow-600/10 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            Panier
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Hamburger — mobile */}
          <button
            className="md:hidden text-gray-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/95 border-t border-yellow-800/30 px-6 py-4">
          <ul className="flex flex-col gap-4 text-sm tracking-[0.2em] uppercase text-gray-300">
            {['Accueil', 'Collection', 'À Propos', 'Contact'].map((item) => (
              <li key={item}>
                <a
                  href={`#${item === 'Accueil' ? 'hero' : item === 'Collection' ? 'collection' : item.toLowerCase().replace(' ', '')}`}
                  className="hover:text-yellow-400 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
