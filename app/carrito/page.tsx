'use client'

import { useCartStore } from '@/store/cartStore'
import Image from 'next/image'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { showToast } from '@/components/Toast'

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, clearCart, getTotal } = useCartStore()
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    address: '',
  })

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsCheckingOut(true)

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          items: items.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
          total: getTotal(),
        }),
      })

      if (res.ok) {
        clearCart()
        showToast('¡Pedido realizado con éxito! Te contactaremos pronto.', 'success')
        setFormData({ customerName: '', email: '', phone: '', address: '' })
      } else {
        const errorData = await res.json().catch(() => ({}))
        showToast(errorData.error || 'Error al procesar el pedido. Intenta nuevamente.', 'error')
      }
    } catch (error) {
      console.error('Error:', error)
      showToast('Error al procesar el pedido. Intenta nuevamente.', 'error')
    } finally {
      setIsCheckingOut(false)
    }
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen py-8 px-4">
        <div className="container mx-auto text-center">
          <ShoppingBag className="w-24 h-24 mx-auto mb-4 text-gray-600" />
          <h1 className="text-4xl font-bold mb-4">Tu carrito está vacío</h1>
          <Link
            href="/productos"
            className="inline-block px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-lg hover:scale-105 transition-transform"
          >
            Explorar Productos
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold mb-8 text-center gradient-text">Carrito de Compras</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="glass-effect rounded-xl p-4 flex flex-col sm:flex-row gap-4">
                <div className="relative w-full sm:w-24 h-48 sm:h-24 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                  <p className="text-neon-blue mb-4">${item.price.toLocaleString()}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 glass-effect rounded-lg px-3 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="hover:text-neon-blue transition-colors"
                        aria-label="Disminuir cantidad"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="mx-2 font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="hover:text-neon-blue transition-colors"
                        aria-label="Aumentar cantidad"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => {
                        removeItem(item.id)
                        showToast(`${item.name} eliminado del carrito`, 'info')
                      }}
                      className="text-red-400 hover:text-red-300 transition-colors"
                      aria-label={`Eliminar ${item.name} del carrito`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xl font-bold gradient-text">
                    ${(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-1">
            <div className="glass-effect rounded-xl p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Resumen</h2>
              <div className="space-y-2 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${getTotal().toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-lg gradient-text">
                  <span>Total:</span>
                  <span>${getTotal().toLocaleString()}</span>
                </div>
              </div>

              <form onSubmit={handleCheckout} className="space-y-4">
                <div>
                  <label htmlFor="customerName" className="block text-sm mb-2">Nombre completo</label>
                  <input
                    id="customerName"
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="w-full px-4 py-2 bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm mb-2">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm mb-2">Teléfono</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="address" className="block text-sm mb-2">Dirección</label>
                  <textarea
                    id="address"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
                    aria-required="true"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isCheckingOut}
                  className="w-full px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-lg hover:scale-105 transition-transform disabled:opacity-50"
                >
                  {isCheckingOut ? 'Procesando...' : 'Realizar Pedido'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}



