'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, Package, Check } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { showToast } from '@/components/Toast'

interface Product {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  category: {
    name: string
  }
  stock: number
  specs: any
}

export default function ProductPage() {
  const params = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const addToCart = useCartStore((state) => state.addItem)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${params.slug}`)
        const data = await res.json()
        setProduct(data)
      } catch (error) {
        console.error('Error fetching product:', error)
      } finally {
        setLoading(false)
      }
    }

    if (params.slug) {
      fetchProduct()
    }
  }, [params.slug])

  if (loading) {
    return (
      <main className="min-h-screen py-8 px-4">
        <div className="container mx-auto">
          <div className="glass-effect rounded-xl p-8 animate-pulse" role="status" aria-label="Cargando producto">
            <div className="bg-gray-300 dark:bg-gray-700 h-96 rounded-lg mb-4"></div>
            <div className="space-y-4">
              <div className="bg-gray-300 dark:bg-gray-700 h-8 rounded w-3/4"></div>
              <div className="bg-gray-300 dark:bg-gray-700 h-6 rounded w-1/2"></div>
              <div className="bg-gray-300 dark:bg-gray-700 h-4 rounded w-full"></div>
              <div className="bg-gray-300 dark:bg-gray-700 h-4 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-screen py-8 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Producto no encontrado</h1>
          <p className="text-gray-400 dark:text-gray-500 mb-6">
            El producto que buscas no existe o ha sido eliminado.
          </p>
          <Link
            href="/productos"
            className="inline-block px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Ver todos los productos
          </Link>
        </div>
      </main>
    )
  }

  const images = typeof product.images === 'string' 
    ? JSON.parse(product.images) 
    : product.images

  const specs = typeof product.specs === 'string' 
    ? JSON.parse(product.specs) 
    : product.specs

  const handleAddToCart = () => {
    if (product.stock === 0) {
      showToast('Este producto está agotado', 'warning')
      return
    }
    
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: (images && images.length > 0 && images[0]) || '/placeholder.jpg',
      quantity: 1,
    })
    
    showToast(`${product.name} agregado al carrito`, 'success')
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Images */}
          <div className="space-y-4">
            <div className="glass-effect rounded-xl overflow-hidden aspect-square relative">
              {images && images.length > 0 && images[selectedImage] ? (
                <Image
                  src={images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10">
                  Sin imagen
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {images && images.length > 0 && images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`glass-effect rounded-lg overflow-hidden flex-shrink-0 w-20 h-20 relative ${
                      selectedImage === idx ? 'ring-2 ring-neon-blue' : ''
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="text-neon-blue mb-2">{product.category.name}</div>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
              <p className="text-2xl font-bold gradient-text mb-6">
                ${product.price.toLocaleString()}
              </p>
            </div>

            <div className="glass-effect p-4 rounded-lg">
              <h2 className="font-semibold mb-2 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Disponibilidad
              </h2>
              {product.stock > 0 ? (
                <p className="text-green-400 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  En stock ({product.stock} disponibles)
                </p>
              ) : (
                <p className="text-red-400">Agotado</p>
              )}
            </div>

            <div>
              <h2 className="font-semibold mb-2">Descripción</h2>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            {specs && Object.keys(specs).length > 0 && (
              <div className="glass-effect p-4 rounded-lg">
                <h2 className="font-semibold mb-4">Especificaciones</h2>
                <div className="space-y-2">
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between border-b border-white/10 pb-2">
                      <span className="text-gray-400">{key}:</span>
                      <span className="text-white">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              aria-label={`Agregar ${product.name} al carrito`}
            >
              <ShoppingCart className="w-5 h-5" />
              {product.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

