import { useState } from 'react'

const products = [
  {
    id: 1,
    name: 'Costume Vert Émeraude',
    subtitle: '3 pièces — Veste, Gilet & Pantalon',
    price: 189000,
    tag: 'Bestseller',
    color: '#2d5a27',
    image: '/photos/photo_2026-06-26_16-48-12.jpg',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Un costume 3 pièces élégant en vert émeraude profond. Coupe ajustée, revers crantés, finitions soignées.',
  },
  {
    id: 2,
    name: 'Costume Bleu Nuit',
    subtitle: '3 pièces — Édition Prestige',
    price: 215000,
    tag: 'Nouveau',
    color: '#1a3a5c',
    image: '/photos/photo_2026-06-26_16-48-23.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'L\'élégance du bleu nuit dans un costume 3 pièces à la coupe impeccable. Pour les grandes occasions.',
  },
  {
    id: 3,
    name: 'Costume Ambre Doré',
    subtitle: '3 pièces — Collection Signature',
    price: 229000,
    tag: 'Exclusif',
    color: '#8b5e0a',
    image: '/photos/photo_2026-06-26_16-48-37.jpg',
    sizes: ['M', 'L', 'XL', 'XXL'],
    description: 'Osez l\'ambre. Ce costume doré illumine chaque entrée. Taillé pour les audacieux.',
  },
  {
    id: 4,
    name: 'Veste Double Boutonnage',
    subtitle: 'Vert Bouteille — Pièce Iconique',
    price: 145000,
    tag: 'Tendance',
    color: '#1c3d2b',
    image: '/photos/photo_2026-06-26_16-49-28.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'La veste double boutonnage revisitée. Structure impeccable, style intemporel.',
  },
  {
    id: 5,
    name: 'Costume Vert Forêt',
    subtitle: '3 pièces — Coupe Classique',
    price: 179000,
    tag: null,
    color: '#2d5a27',
    image: '/photos/photo_2026-06-26_16-47-34.jpg',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Un classique réinventé. Le vert forêt profond allie nature et élégance urbaine.',
  },
  {
    id: 6,
    name: 'Costume Prestige',
    subtitle: '3 pièces — Édition Limitée',
    price: 249000,
    tag: 'Édition Limitée',
    color: '#3d2b1c',
    image: '/photos/photo_2026-06-26_16-49-37.jpg',
    sizes: ['M', 'L', 'XL'],
    description: 'Notre pièce la plus prestigieuse. Chaque détail est pensé pour l\'excellence absolue.',
  },
  {
    id: 7,
    name: 'Veste de Soirée',
    subtitle: 'Coupe Moderne — Slim Fit',
    price: 125000,
    tag: null,
    color: '#1a1a1a',
    image: '/photos/photo_2026-06-26_16-47-46.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'La veste de soirée par excellence. Slim fit, col revers, allure contemporaine.',
  },
  {
    id: 8,
    name: 'Ensemble Cérémonie',
    subtitle: '2 pièces — Style Affirmed',
    price: 159000,
    tag: 'Nouveau',
    color: '#2d5a27',
    image: '/photos/photo_2026-06-26_16-49-44.jpg',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Un ensemble cérémonie aux finitions parfaites. L\'alliance du style et du confort.',
  },
]

function formatPrice(price) {
  return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA'
}

function ProductCard({ product, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(null)
  const [hovered, setHovered] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    if (!selectedSize) return
    onAddToCart({ ...product, selectedSize })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div
      className="group relative bg-neutral-900 overflow-hidden flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tag */}
      {product.tag && (
        <div className="absolute top-4 left-4 z-10 bg-yellow-500 text-black text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1">
          {product.tag}
        </div>
      )}

      {/* Image container */}
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            hovered ? 'scale-110' : 'scale-100'
          }`}
        />
        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <p className="text-white text-sm px-6 text-center leading-relaxed italic">
            "{product.description}"
          </p>
        </div>
      </div>

      {/* Product info */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <h3 className="text-white text-lg font-light tracking-wide">{product.name}</h3>
          <p className="text-gray-500 text-xs tracking-[0.1em] uppercase mt-1">{product.subtitle}</p>
        </div>

        {/* Size selector */}
        <div className="mb-4">
          <p className="text-gray-400 text-xs tracking-[0.2em] uppercase mb-2">Taille</p>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-9 h-9 text-xs border transition-all ${
                  selectedSize === size
                    ? 'border-yellow-500 text-yellow-400 bg-yellow-500/10'
                    : 'border-gray-700 text-gray-400 hover:border-gray-500'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Price + Add to cart */}
        <div className="mt-auto flex items-center justify-between">
          <span className="text-yellow-400 text-lg font-light">{formatPrice(product.price)}</span>
          <button
            onClick={handleAdd}
            disabled={!selectedSize}
            className={`px-4 py-2 text-xs tracking-[0.2em] uppercase transition-all border ${
              added
                ? 'bg-green-600 border-green-600 text-white'
                : selectedSize
                ? 'border-yellow-600 text-yellow-400 hover:bg-yellow-600/10'
                : 'border-gray-700 text-gray-600 cursor-not-allowed'
            }`}
          >
            {added ? '✓ Ajouté' : 'Ajouter'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Products({ onAddToCart }) {
  const [filter, setFilter] = useState('tous')

  const filters = ['tous', 'costumes', 'vestes', 'exclusifs']

  const filtered = products.filter((p) => {
    if (filter === 'tous') return true
    if (filter === 'costumes') return p.subtitle.includes('3 pièces') || p.subtitle.includes('2 pièces')
    if (filter === 'vestes') return p.subtitle.includes('Veste') || p.name.includes('Veste')
    if (filter === 'exclusifs') return p.tag === 'Exclusif' || p.tag === 'Édition Limitée'
    return true
  })

  return (
    <section id="collection" className="bg-black py-24 px-6 md:px-12">
      {/* Section header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-px bg-yellow-700" />
            <span className="text-yellow-600 text-xs tracking-[0.5em] uppercase">Notre Sélection</span>
            <div className="w-16 h-px bg-yellow-700" />
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            La Collection
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
            Des pièces conçues pour les hommes qui comprennent que le style est une forme de respect.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 text-xs tracking-[0.3em] uppercase border transition-all ${
                filter === f
                  ? 'border-yellow-500 text-yellow-400 bg-yellow-500/10'
                  : 'border-gray-700 text-gray-400 hover:border-gray-500'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  )
}
