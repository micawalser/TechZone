'use client'

import { useState, useEffect, useRef } from 'react'
import { X, Upload, Trash2, Plus } from 'lucide-react'
import Image from 'next/image'
import { showToast } from '@/components/Toast'

interface ProductModalProps {
  product?: any
  categories: any[]
  onClose: () => void
  onSave: () => void
}

export default function ProductModal({ product, categories, onClose, onSave }: ProductModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    price: 0,
    stock: 0,
    categoryId: '',
    featured: false,
    active: true,
    images: '[]',
    specs: '{}',
  })
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)
  const [specs, setSpecs] = useState<Array<{ key: string; value: string }>>([{ key: '', value: '' }])
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (product) {
      const images = typeof product.images === 'string' 
        ? JSON.parse(product.images || '[]')
        : product.images || []
      
      const productSpecs = typeof product.specs === 'string' 
        ? JSON.parse(product.specs || '{}')
        : product.specs || {}
      
      // Convertir specs de objeto a array de key-value
      const specsArray = Object.keys(productSpecs).length > 0
        ? Object.entries(productSpecs).map(([key, value]) => ({ key, value: String(value) }))
        : [{ key: '', value: '' }]
      
      setFormData({
        name: product.name || '',
        slug: product.slug || '',
        description: product.description || '',
        price: product.price || 0,
        stock: product.stock || 0,
        categoryId: product.categoryId || '',
        featured: product.featured || false,
        active: product.active !== undefined ? product.active : true,
        images: typeof product.images === 'string' ? product.images : JSON.stringify(product.images || []),
        specs: typeof product.specs === 'string' ? product.specs : JSON.stringify(product.specs || {}),
      })
      setImageUrls(Array.isArray(images) ? images : [])
      setSpecs(specsArray)
    } else {
      setImageUrls([])
      setSpecs([{ key: '', value: '' }])
    }
  }, [product])

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const formData = new FormData()
        formData.append('file', file)

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (!res.ok) {
          const error = await res.json()
          throw new Error(error.error || 'Error al subir la imagen')
        }

        const data = await res.json()
        return data.url
      })

      const urls = await Promise.all(uploadPromises)
      const newUrls = [...imageUrls, ...urls]
      setImageUrls(newUrls)
      setFormData({ ...formData, images: JSON.stringify(newUrls) })
      showToast(`${urls.length} imagen(es) subida(s) correctamente`, 'success')
    } catch (error: any) {
      console.error('Error uploading files:', error)
      showToast(error.message || 'Error al subir las imágenes', 'error')
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleRemoveImage = (index: number) => {
    const newUrls = imageUrls.filter((_, i) => i !== index)
    setImageUrls(newUrls)
    setFormData({ ...formData, images: JSON.stringify(newUrls) })
    showToast('Imagen eliminada', 'info')
  }

  const handleAddSpec = () => {
    setSpecs([...specs, { key: '', value: '' }])
  }

  const handleRemoveSpec = (index: number) => {
    if (specs.length > 1) {
      setSpecs(specs.filter((_, i) => i !== index))
    }
  }

  const handleSpecChange = (index: number, field: 'key' | 'value', value: string) => {
    const newSpecs = [...specs]
    newSpecs[index][field] = value
    setSpecs(newSpecs)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Convertir specs de array a objeto JSON
    const specsObject: Record<string, string> = {}
    specs.forEach((spec) => {
      if (spec.key.trim() && spec.value.trim()) {
        specsObject[spec.key.trim()] = spec.value.trim()
      }
    })

    // Actualizar imágenes y specs antes de enviar
    const finalFormData = {
      ...formData,
      images: JSON.stringify(imageUrls),
      specs: JSON.stringify(specsObject),
    }

    try {
      const url = product ? `/api/products/${product.id}` : '/api/products'
      const method = product ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalFormData),
      })

      if (res.ok) {
        showToast(product ? 'Producto actualizado correctamente' : 'Producto creado correctamente', 'success')
        onSave()
        onClose()
      } else {
        const error = await res.json().catch(() => ({}))
        showToast(error.error || 'Error al guardar el producto', 'error')
      }
    } catch (error) {
      console.error('Error:', error)
      showToast('Error al guardar el producto', 'error')
    }
  }

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass-effect rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {product ? 'Editar Producto' : 'Nuevo Producto'}
          </h2>
          <button onClick={onClose} className="hover:text-red-400 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Nombre</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  name: e.target.value,
                  slug: generateSlug(e.target.value),
                })
              }}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Slug (URL)</label>
            <input
              type="text"
              required
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Descripción</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2">Precio</label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Stock</label>
              <input
                type="number"
                required
                min="0"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">Categoría</label>
            <select
              required
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
            >
              <option value="">Seleccionar categoría</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm mb-2">Imágenes</label>
            
            {/* Upload Button */}
            <div className="mb-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                id="image-upload"
                disabled={uploading}
              />
              <label
                htmlFor="image-upload"
                className={`inline-flex items-center gap-2 px-4 py-2 glass-effect rounded-lg cursor-pointer hover:scale-105 transition-transform ${
                  uploading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Upload className="w-5 h-5" />
                <span>{uploading ? 'Subiendo...' : 'Subir Imágenes'}</span>
              </label>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                Formatos permitidos: JPEG, PNG, WEBP, GIF. Máximo 5MB por imagen.
              </p>
            </div>

            {/* Image Preview Grid */}
            {imageUrls.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-4">
                {imageUrls.map((url, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-square relative rounded-lg overflow-hidden glass-effect">
                      <Image
                        src={url}
                        alt={`Imagen ${index + 1}`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-2 right-2 p-1 bg-red-500/80 hover:bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Eliminar imagen"
                      >
                        <Trash2 className="w-4 h-4 text-white" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 truncate">
                      {url.split('/').pop()}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Fallback: Manual URL input */}
            <details className="mt-4">
              <summary className="cursor-pointer text-sm text-gray-400 dark:text-gray-500 hover:text-gray-300 dark:hover:text-gray-400 mb-2">
                O ingresar URLs manualmente
              </summary>
              <textarea
                value={JSON.stringify(imageUrls, null, 2)}
                onChange={(e) => {
                  try {
                    const parsed = JSON.parse(e.target.value)
                    if (Array.isArray(parsed)) {
                      setImageUrls(parsed)
                      setFormData({ ...formData, images: JSON.stringify(parsed) })
                    }
                  } catch {
                    // Invalid JSON, ignore
                  }
                }}
                rows={3}
                placeholder='["https://ejemplo.com/imagen1.jpg"]'
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue font-mono text-sm mt-2"
              />
            </details>
          </div>

          <div>
            <label className="block text-sm mb-2">Especificaciones</label>
            <div className="space-y-3">
              {specs.map((spec, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <input
                    type="text"
                    placeholder="Nombre (ej: Marca, Modelo, Color)"
                    value={spec.key}
                    onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
                  />
                  <input
                    type="text"
                    placeholder="Valor"
                    value={spec.value}
                    onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-blue"
                  />
                  {specs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSpec(index)}
                      className="p-2 text-red-400 hover:text-red-300 transition-colors"
                      aria-label="Eliminar especificación"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddSpec}
                className="flex items-center gap-2 px-4 py-2 glass-effect rounded-lg hover:scale-105 transition-transform text-sm"
              >
                <Plus className="w-4 h-4" />
                Agregar Especificación
              </button>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              Agrega las características del producto (Marca, Modelo, Color, etc.)
            </p>
          </div>

          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4"
              />
              <span>Producto destacado</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.active}
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                className="w-4 h-4"
              />
              <span>Activo</span>
            </label>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold hover:scale-105 transition-transform"
            >
              Guardar
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 glass-effect rounded-lg font-semibold hover:scale-105 transition-transform"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}



