import Link from 'next/link'
import { ShoppingCart, Zap, Shield, TrendingUp } from 'lucide-react'
import ProductGrid from '@/components/ProductGrid'
import CategoryCarousel from '@/components/CategoryCarousel'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 via-neon-purple/20 to-neon-pink/20 blur-3xl dark:opacity-100 opacity-30"></div>
        <div className="container mx-auto relative z-10">
          <div className="text-center space-y-8 animate-slide-up">
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold">
              <span className="gradient-text">TechZone</span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl dark:text-gray-300 text-gray-700 max-w-3xl mx-auto">
              Electrónica de Vanguardia al Alcance de tus Manos
            </p>
            <p className="text-base sm:text-lg dark:text-gray-400 text-gray-600 max-w-2xl mx-auto px-4">
              Descubre los últimos avances tecnológicos con productos de calidad premium
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link 
                href="/productos"
                className="px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-lg hover:scale-105 transition-transform shadow-lg shadow-neon-blue/50 focus:outline-none focus:ring-2 focus:ring-neon-blue"
                aria-label="Explorar todos los productos"
              >
                Explorar Productos
              </Link>
              <Link 
                href="/admin"
                className="px-8 py-4 glass-effect rounded-lg font-semibold text-lg hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-neon-purple"
                aria-label="Acceder al panel de administración"
              >
                Panel Admin
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="glass-effect p-6 rounded-xl text-center hover:scale-105 transition-transform">
              <Zap className="w-12 h-12 mx-auto mb-4 text-neon-blue" />
              <h3 className="text-xl font-semibold mb-2">Envío Rápido</h3>
              <p className="dark:text-gray-400 text-gray-600">Entrega express en 24-48 horas</p>
            </div>
            <div className="glass-effect p-6 rounded-xl text-center hover:scale-105 transition-transform">
              <Shield className="w-12 h-12 mx-auto mb-4 text-neon-purple" />
              <h3 className="text-xl font-semibold mb-2">Garantía Total</h3>
              <p className="dark:text-gray-400 text-gray-600">Protección completa en todos los productos</p>
            </div>
            <div className="glass-effect p-6 rounded-xl text-center hover:scale-105 transition-transform">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-neon-pink" />
              <h3 className="text-xl font-semibold mb-2">Tecnología Top</h3>
              <p className="dark:text-gray-400 text-gray-600">Solo productos de última generación</p>
            </div>
            <div className="glass-effect p-6 rounded-xl text-center hover:scale-105 transition-transform">
              <ShoppingCart className="w-12 h-12 mx-auto mb-4 text-neon-blue" />
              <h3 className="text-xl font-semibold mb-2">Compra Segura</h3>
              <p className="dark:text-gray-400 text-gray-600">Pagos 100% protegidos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center gradient-text">Categorías</h2>
          <CategoryCarousel />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center gradient-text">Productos Destacados</h2>
          <ProductGrid featured={true} limit={8} />
        </div>
      </section>
    </main>
  )
}

