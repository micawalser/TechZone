'use client'

import { useState, useEffect } from 'react'
import { Package, CheckCircle, XCircle, Clock } from 'lucide-react'

interface Order {
  id: string
  customerName: string
  email: string
  total: number
  status: string
  createdAt: string
  items: any[]
}

interface OrderListProps {
  onUpdate: () => void
}

export default function OrderList({ onUpdate }: OrderListProps) {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders')
      const data = await res.json()
      setOrders(data)
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      fetchOrders()
      onUpdate()
    } catch (error) {
      console.error('Error updating order:', error)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-400" />
      default:
        return <Clock className="w-5 h-5 text-yellow-400" />
    }
  }

  const getStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      'pending': 'Pendiente',
      'processing': 'En Proceso',
      'shipped': 'Enviado',
      'delivered': 'Entregado',
      'cancelled': 'Cancelado',
    }
    return statusMap[status] || status
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'text-green-400 dark:text-green-400'
      case 'cancelled':
        return 'text-red-400 dark:text-red-400'
      case 'shipped':
        return 'text-blue-400 dark:text-blue-400'
      case 'processing':
        return 'text-yellow-500 dark:text-yellow-400'
      case 'pending':
        return 'text-orange-400 dark:text-orange-400'
      default:
        return 'text-gray-600 dark:text-gray-400'
    }
  }

  if (loading) {
    return <div className="text-center py-8 text-gray-400">Cargando pedidos...</div>
  }

  return (
    <div className="space-y-4">
      {orders.length === 0 ? (
        <div className="text-center py-12 glass-effect rounded-xl">
          <Package className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <p className="text-gray-400">No hay pedidos aún</p>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="glass-effect rounded-xl p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold mb-1">{order.customerName}</h3>
                <p className="text-gray-400 text-sm">{order.email}</p>
                <p className="text-gray-400 text-sm">
                  {new Date(order.createdAt).toLocaleDateString('es-ES')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold gradient-text mb-2">
                  ${order.total.toLocaleString()}
                </p>
                <div className={`flex items-center gap-2 justify-end ${getStatusColor(order.status)} font-semibold`}>
                  {getStatusIcon(order.status)}
                  <span>{getStatusText(order.status)}</span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold mb-2">Productos:</h4>
              <div className="space-y-1">
                {order.items?.map((item: any, idx: number) => (
                  <div key={idx} className="text-sm text-gray-400">
                    {item.quantity}x {item.product?.name || 'Producto'} - ${item.price.toLocaleString()}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              <label className="block text-sm font-semibold mb-2 w-full text-gray-900 dark:text-gray-100">Cambiar Estado:</label>
              <select
                value={order.status}
                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                className="px-4 py-2 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue text-gray-900 dark:text-gray-100 font-medium cursor-pointer min-w-[180px]"
              >
                <option value="pending">Pendiente</option>
                <option value="processing">En Proceso</option>
                <option value="shipped">Enviado</option>
                <option value="delivered">Entregado</option>
                <option value="cancelled">Cancelado</option>
              </select>
            </div>
          </div>
        ))
      )}
    </div>
  )
}



