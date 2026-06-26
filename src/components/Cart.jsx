function formatPrice(price) {
  return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA'
}

export default function Cart({ items, onClose, onRemove, onUpdateQty }) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-neutral-950 border-l border-yellow-900/30 z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-800">
          <div>
            <h2 className="text-white text-lg font-light tracking-wide">Mon Panier</h2>
            <p className="text-gray-500 text-xs tracking-[0.2em] uppercase mt-1">
              {items.length} article{items.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-gray-700 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <p className="text-gray-500 text-sm tracking-wide">Votre panier est vide</p>
              <p className="text-gray-700 text-xs mt-2">Découvrez notre collection</p>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {items.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 border-b border-neutral-800 pb-5">
                  {/* Thumbnail */}
                  <div className="w-20 h-24 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-white text-sm font-light">{item.name}</h3>
                      <p className="text-gray-500 text-xs mt-1">Taille : {item.selectedSize}</p>
                      <p className="text-yellow-400 text-sm mt-1">{formatPrice(item.price)}</p>
                    </div>

                    {/* Qty + Remove */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-neutral-700">
                        <button
                          onClick={() => onUpdateQty(item.id, item.selectedSize, item.qty - 1)}
                          className="w-8 h-8 text-gray-400 hover:text-white hover:bg-neutral-800 transition-colors flex items-center justify-center text-lg"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-white text-sm">{item.qty}</span>
                        <button
                          onClick={() => onUpdateQty(item.id, item.selectedSize, item.qty + 1)}
                          className="w-8 h-8 text-gray-400 hover:text-white hover:bg-neutral-800 transition-colors flex items-center justify-center text-lg"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemove(item.id, item.selectedSize)}
                        className="text-gray-600 hover:text-red-400 transition-colors text-xs tracking-widest uppercase"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-neutral-800">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400 text-sm tracking-wide">Sous-total</span>
              <span className="text-white text-sm">{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-gray-400 text-sm tracking-wide">Livraison</span>
              <span className="text-gray-400 text-sm">À calculer</span>
            </div>
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-neutral-800">
              <span className="text-white text-base tracking-wide">Total</span>
              <span className="text-yellow-400 text-xl font-light">{formatPrice(total)}</span>
            </div>

            <button className="w-full mt-5 bg-yellow-500 hover:bg-yellow-400 text-black text-sm tracking-[0.3em] uppercase py-4 transition-all font-medium">
              Commander
            </button>
            <button
              onClick={onClose}
              className="w-full mt-3 border border-gray-700 text-gray-400 text-xs tracking-[0.3em] uppercase py-3 hover:border-gray-500 hover:text-gray-300 transition-all"
            >
              Continuer mes achats
            </button>
          </div>
        )}
      </div>
    </>
  )
}
