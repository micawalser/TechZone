'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductGrid from '@/components/ProductGrid'
import SearchBar from '@/components/SearchBar'
import ProductFilters from '@/components/ProductFilters'

interface Category {
  id: string
  name: string
  slug: string
}

function ProductosContent() {
  const searchParams = useSearchParams()
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((error) => console.error('Error fetching categories:', error))
  }, [])

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center gradient-text">
          Nuestros Productos
        </h1>
        
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 items-center justify-between">
          <div className="w-full sm:flex-1">
            <SearchBar />
          </div>
          <ProductFilters categories={categories} />
        </div>

        {/* Results info */}
        {searchParams.get('q') && (
          <div className="mb-4 text-sm text-gray-400 dark:text-gray-500">
            Resultados para: <span className="font-semibold text-gray-600 dark:text-gray-300">{searchParams.get('q')}</span>
          </div>
        )}

        <ProductGrid />
      </div>
    </main>
  )
}

export default function ProductosPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen py-8 px-4">
        <div className="container mx-auto">
          <div className="text-center py-12 text-gray-400">Cargando...</div>
        </div>
      </main>
    }>
      <ProductosContent />
    </Suspense>
  )
}
