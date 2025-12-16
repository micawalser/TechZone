'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { motion } from 'framer-motion'
import { showToast } from './Toast'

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
  stock: number
}

export default function ProductCard({ product }: { product: Product }) {
  const addToCart = useCartStore((state) => state.addItem)
  const images = typeof product.images === 'string' 
    ? JSON.parse(product.images) 
    : product.images

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="glass-effect rounded-xl overflow-hidden group"
    >
      <Link href={`/productos/${product.slug}`}>
        <div className="relative h-48 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 overflow-hidden">
          {images && images.length > 0 && images[0] ? (
            <Image
              src={images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10">
              Sin imagen
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-semibold">Agotado</span>
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-4">
        <div className="text-sm text-neon-blue dark:text-neon-blue text-blue-600 mb-1">{product.category.name}</div>
        <Link href={`/productos/${product.slug}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-neon-blue dark:hover:text-neon-blue hover:text-blue-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-400 dark:text-gray-400 text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold gradient-text">
            ${product.price.toLocaleString()}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={`Agregar ${product.name} al carrito`}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

