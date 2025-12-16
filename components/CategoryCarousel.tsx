'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface Category {
  id: string
  name: string
  slug: string
  image: string | null
}

export default function CategoryCarousel() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/categories')
        const data = await res.json()
        setCategories(data)
      } catch (error) {
        console.error('Error fetching categories:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (loading) {
    return <div className="text-center py-8 text-gray-400 dark:text-gray-400 text-gray-600">Cargando categorías...</div>
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" role="list">
      {categories.map((category, index) => (
        <motion.div
          key={category.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          role="listitem"
        >
          <Link
            href={`/productos?categoria=${category.slug}`}
            className="block glass-effect rounded-xl p-6 min-w-[200px] text-center hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-neon-blue"
            aria-label={`Ver productos de ${category.name}`}
          >
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center text-2xl font-bold">
              {category.name.charAt(0)}
            </div>
            <h3 className="font-semibold text-lg">{category.name}</h3>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}

