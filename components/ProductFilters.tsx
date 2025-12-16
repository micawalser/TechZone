'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Filter, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Category {
  id: string
  name: string
  slug: string
}

interface ProductFiltersProps {
  categories: Category[]
}

export default function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isOpen, setIsOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('categoria') || ''
  )
  const [sortBy, setSortBy] = useState<string>(
    searchParams.get('ordenar') || 'recientes'
  )
  const [priceRange, setPriceRange] = useState({
    min: searchParams.get('min') || '',
    max: searchParams.get('max') || '',
  })

  const applyFilters = () => {
    const params = new URLSearchParams()
    
    if (searchParams.get('q')) {
      params.set('q', searchParams.get('q')!)
    }
    
    if (selectedCategory) {
      params.set('categoria', selectedCategory)
    }
    
    if (sortBy) {
      params.set('ordenar', sortBy)
    }
    
    if (priceRange.min) {
      params.set('min', priceRange.min)
    }
    
    if (priceRange.max) {
      params.set('max', priceRange.max)
    }
    
    router.push(`/productos?${params.toString()}`)
    setIsOpen(false)
  }

  const clearFilters = () => {
    setSelectedCategory('')
    setSortBy('recientes')
    setPriceRange({ min: '', max: '' })
    const params = new URLSearchParams()
    if (searchParams.get('q')) {
      params.set('q', searchParams.get('q')!)
    }
    router.push(`/productos?${params.toString()}`)
  }

  const hasActiveFilters = selectedCategory || sortBy !== 'recientes' || priceRange.min || priceRange.max

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 glass-effect rounded-lg hover:scale-105 transition-transform"
        aria-label="Abrir filtros"
      >
        <Filter className="w-5 h-5" />
        <span className="hidden sm:inline">Filtros</span>
        {hasActiveFilters && (
          <span className="bg-neon-pink text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            !
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full sm:w-96 glass-effect border-l border-white/10 z-50 p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Filtros</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:opacity-70 transition-opacity"
                  aria-label="Cerrar filtros"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Categorías */}
                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Categoría
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2 glass-effect rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue"
                  >
                    <option value="">Todas las categorías</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Ordenar */}
                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Ordenar por
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-2 glass-effect rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue"
                  >
                    <option value="recientes">Más recientes</option>
                    <option value="precio-asc">Precio: menor a mayor</option>
                    <option value="precio-desc">Precio: mayor a menor</option>
                    <option value="nombre-asc">Nombre: A-Z</option>
                    <option value="nombre-desc">Nombre: Z-A</option>
                  </select>
                </div>

                {/* Rango de precio */}
                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Rango de precio
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs mb-1">Mínimo</label>
                      <input
                        type="number"
                        value={priceRange.min}
                        onChange={(e) =>
                          setPriceRange({ ...priceRange, min: e.target.value })
                        }
                        placeholder="0"
                        min="0"
                        className="w-full px-4 py-2 glass-effect rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue"
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-1">Máximo</label>
                      <input
                        type="number"
                        value={priceRange.max}
                        onChange={(e) =>
                          setPriceRange({ ...priceRange, max: e.target.value })
                        }
                        placeholder="∞"
                        min="0"
                        className="w-full px-4 py-2 glass-effect rounded-lg border border-white/10 focus:outline-none focus:ring-2 focus:ring-neon-blue"
                      />
                    </div>
                  </div>
                </div>

                {/* Botones */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={applyFilters}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold hover:scale-105 transition-transform"
                  >
                    Aplicar
                  </button>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="px-6 py-3 glass-effect rounded-lg font-semibold hover:opacity-70 transition-opacity"
                    >
                      Limpiar
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

