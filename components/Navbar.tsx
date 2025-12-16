'use client'

import Link from 'next/link'
import { ShoppingCart, Menu, X, Sun, Moon } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import { useThemeStore } from '@/store/themeStore'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const cartCount = useCartStore((state) => state.items.length)
  const { theme, toggleTheme } = useThemeStore()

  return (
    <nav className="sticky top-0 z-50 glass-effect border-b dark:border-white/10 border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold gradient-text">
            TechZone
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="hover:text-neon-blue dark:hover:text-neon-blue transition-colors" aria-label="Ir a inicio">
              Inicio
            </Link>
            <Link href="/productos" className="hover:text-neon-blue dark:hover:text-neon-blue transition-colors" aria-label="Ver productos">
              Productos
            </Link>
            <Link href="/admin" className="hover:text-neon-purple dark:hover:text-neon-purple transition-colors" aria-label="Panel de administración">
              Admin
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-white/10 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-blue-600" />
              )}
            </button>
            <Link 
              href="/carrito" 
              className="relative hover:text-neon-blue dark:hover:text-neon-blue transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-neon-pink dark:bg-neon-pink text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link 
              href="/" 
              className="block hover:text-neon-blue dark:hover:text-neon-blue transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Inicio
            </Link>
            <Link 
              href="/productos" 
              className="block hover:text-neon-blue dark:hover:text-neon-blue transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Productos
            </Link>
            <Link 
              href="/admin" 
              className="block hover:text-neon-purple dark:hover:text-neon-purple transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Admin
            </Link>
            <button
              onClick={() => {
                toggleTheme()
                setIsOpen(false)
              }}
              className="flex items-center gap-2 w-full hover:text-neon-blue dark:hover:text-neon-blue transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-5 h-5" />
                  Modo Claro
                </>
              ) : (
                <>
                  <Moon className="w-5 h-5" />
                  Modo Oscuro
                </>
              )}
            </button>
            <Link 
              href="/carrito" 
              className="flex items-center gap-2 hover:text-neon-blue dark:hover:text-neon-blue transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <ShoppingCart className="w-5 h-5" />
              Carrito {cartCount > 0 && `(${cartCount})`}
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

