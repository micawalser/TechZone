'use client'

import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  images: string[]
  category: {
    name: string
  }
  featured: boolean
  stock: number
}

interface ProductGridProps {
  featured?: boolean
  categoryId?: string
  limit?: number
}

export default function ProductGrid({ featured, categoryId, limit }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const searchParams = new URLSearchParams(window.location.search)
        let url = '/api/products?'
        if (featured) url += 'featured=true&'
        if (categoryId) url += `categoryId=${categoryId}&`
        if (limit) url += `limit=${limit}&`
        
        // Add search and filter params
        const q = searchParams.get('q')
        const categoria = searchParams.get('categoria')
        const ordenar = searchParams.get('ordenar')
        const min = searchParams.get('min')
        const max = searchParams.get('max')
        
        if (q) url += `q=${encodeURIComponent(q)}&`
        if (categoria) url += `categoria=${encodeURIComponent(categoria)}&`
        if (ordenar) url += `ordenar=${encodeURIComponent(ordenar)}&`
        if (min) url += `min=${encodeURIComponent(min)}&`
        if (max) url += `max=${encodeURIComponent(max)}&`
        
        const res = await fetch(url)
        if (!res.ok) {
          console.error('Error response:', res.status, res.statusText)
          const errorData = await res.json().catch(() => ({}))
          console.error('Error data:', errorData)
          setProducts([])
          return
        }
        const data = await res.json()
        if (data.error) {
          console.error('API error:', data.error)
          setProducts([])
        } else {
          setProducts(data)
        }
      } catch (error) {
        console.error('Error fetching products:', error)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [featured, categoryId, limit])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" role="status" aria-label="Cargando productos">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="glass-effect rounded-xl p-6 animate-pulse">
            <div className="bg-gray-300 dark:bg-gray-700 h-48 rounded-lg mb-4"></div>
            <div className="bg-gray-300 dark:bg-gray-700 h-4 rounded mb-2"></div>
            <div className="bg-gray-300 dark:bg-gray-700 h-4 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 dark:text-gray-400 text-gray-600 text-lg">No se encontraron productos</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

