'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Package, ShoppingCart, Users } from 'lucide-react'
import ProductModal from '@/components/admin/ProductModal'
import CategoryModal from '@/components/admin/CategoryModal'
import OrderList from '@/components/admin/OrderList'

interface Stats {
  totalProducts: number
  totalOrders: number
  totalRevenue: number
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'products' | 'categories' | 'orders'>('products')
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [stats, setStats] = useState<Stats>({ totalProducts: 0, totalOrders: 0, totalRevenue: 0 })
  const [showProductModal, setShowProductModal] = useState(false)
  const [showCategoryModal, setShowCategoryModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<any>(null)
  const [editingCategory, setEditingCategory] = useState<any>(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const [productsRes, categoriesRes, ordersRes] = await Promise.all([
      fetch('/api/products'),
      fetch('/api/categories'),
      fetch('/api/orders'),
    ])

    const productsData = await productsRes.json()
    const categoriesData = await categoriesRes.json()
    const ordersData = await ordersRes.json()

    setProducts(productsData)
    setCategories(categoriesData)
    
    const totalRevenue = ordersData.reduce((sum: number, order: any) => sum + order.total, 0)
    setStats({
      totalProducts: productsData.length,
      totalOrders: ordersData.length,
      totalRevenue,
    })
  }

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return

    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' })
      fetchData()
    } catch (error) {
      console.error('Error deleting product:', error)
    }
  }

  const handleDeleteCategory = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta categoría?')) return

    try {
      await fetch(`/api/categories/${id}`, { method: 'DELETE' })
      fetchData()
    } catch (error) {
      console.error('Error deleting category:', error)
    }
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold mb-8 text-center gradient-text">Panel de Administración</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-effect rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 mb-1">Productos</p>
                <p className="text-3xl font-bold gradient-text">{stats.totalProducts}</p>
              </div>
              <Package className="w-12 h-12 text-neon-blue" />
            </div>
          </div>
          <div className="glass-effect rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 mb-1">Pedidos</p>
                <p className="text-3xl font-bold gradient-text">{stats.totalOrders}</p>
              </div>
              <ShoppingCart className="w-12 h-12 text-neon-purple" />
            </div>
          </div>
          <div className="glass-effect rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 mb-1">Ingresos</p>
                <p className="text-3xl font-bold gradient-text">${stats.totalRevenue.toLocaleString()}</p>
              </div>
              <Users className="w-12 h-12 text-neon-pink" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-white/10">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'products'
                ? 'border-b-2 border-neon-blue text-neon-blue'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Productos
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'categories'
                ? 'border-b-2 border-neon-blue text-neon-blue'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Categorías
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'orders'
                ? 'border-b-2 border-neon-blue text-neon-blue'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Pedidos
          </button>
        </div>

        {/* Content */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Productos</h2>
              <button
                onClick={() => {
                  setEditingProduct(null)
                  setShowProductModal(true)
                }}
                className="px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Nuevo Producto
              </button>
            </div>
            <div className="glass-effect rounded-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="text-left p-4">Nombre</th>
                    <th className="text-left p-4">Categoría</th>
                    <th className="text-left p-4">Precio</th>
                    <th className="text-left p-4">Stock</th>
                    <th className="text-left p-4">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-t border-white/10">
                      <td className="p-4">{product.name}</td>
                      <td className="p-4">{product.category?.name || 'Sin categoría'}</td>
                      <td className="p-4">${product.price.toLocaleString()}</td>
                      <td className="p-4">{product.stock}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingProduct(product)
                              setShowProductModal(true)
                            }}
                            className="p-2 hover:bg-white/10 rounded transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 hover:bg-red-500/20 rounded transition-colors text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Categorías</h2>
              <button
                onClick={() => {
                  setEditingCategory(null)
                  setShowCategoryModal(true)
                }}
                className="px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Nueva Categoría
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {categories.map((category) => (
                <div key={category.id} className="glass-effect rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{category.description || 'Sin descripción'}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingCategory(category)
                        setShowCategoryModal(true)
                      }}
                      className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors flex items-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Editar
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id)}
                      className="px-4 py-2 bg-red-500/20 rounded-lg hover:bg-red-500/30 transition-colors text-red-400 flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && <OrderList onUpdate={fetchData} />}

        {/* Modals */}
        {showProductModal && (
          <ProductModal
            product={editingProduct}
            categories={categories}
            onClose={() => {
              setShowProductModal(false)
              setEditingProduct(null)
            }}
            onSave={fetchData}
          />
        )}

        {showCategoryModal && (
          <CategoryModal
            category={editingCategory}
            onClose={() => {
              setShowCategoryModal(false)
              setEditingCategory(null)
            }}
            onSave={fetchData}
          />
        )}
      </div>
    </main>
  )
}



