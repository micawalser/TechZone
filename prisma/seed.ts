import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Crear categorías
  const smartphones = await prisma.category.upsert({
    where: { slug: 'smartphones' },
    update: {},
    create: {
      name: 'Smartphones',
      slug: 'smartphones',
      description: 'Teléfonos inteligentes de última generación',
    },
  })

  const laptops = await prisma.category.upsert({
    where: { slug: 'laptops' },
    update: {},
    create: {
      name: 'Laptops',
      slug: 'laptops',
      description: 'Computadoras portátiles de alto rendimiento',
    },
  })

  const headphones = await prisma.category.upsert({
    where: { slug: 'auriculares' },
    update: {},
    create: {
      name: 'Auriculares',
      slug: 'auriculares',
      description: 'Auriculares y audífonos de calidad premium',
    },
  })

  const smartwatch = await prisma.category.upsert({
    where: { slug: 'smartwatches' },
    update: {},
    create: {
      name: 'Smartwatches',
      slug: 'smartwatches',
      description: 'Relojes inteligentes con funciones avanzadas',
    },
  })

  // Crear productos
  await prisma.product.upsert({
    where: { slug: 'iphone-15-pro' },
    update: {},
    create: {
      name: 'iPhone 15 Pro',
      slug: 'iphone-15-pro',
      description: 'El smartphone más avanzado de Apple con chip A17 Pro, cámara de 48MP y pantalla Super Retina XDR.',
      price: 1299.99,
      stock: 50,
      categoryId: smartphones.id,
      featured: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800',
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
      ]),
      specs: JSON.stringify({
        'Pantalla': '6.1 pulgadas Super Retina XDR',
        'Procesador': 'A17 Pro',
        'RAM': '8GB',
        'Almacenamiento': '256GB',
        'Cámara': '48MP + 12MP + 12MP',
        'Batería': '3274 mAh',
      }),
    },
  })

  await prisma.product.upsert({
    where: { slug: 'macbook-pro-16' },
    update: {},
    create: {
      name: 'MacBook Pro 16"',
      slug: 'macbook-pro-16',
      description: 'Laptop profesional con chip M3 Max, pantalla Liquid Retina XDR y hasta 22 horas de batería.',
      price: 2499.99,
      stock: 30,
      categoryId: laptops.id,
      featured: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800',
      ]),
      specs: JSON.stringify({
        'Pantalla': '16.2 pulgadas Liquid Retina XDR',
        'Procesador': 'Apple M3 Max',
        'RAM': '36GB',
        'Almacenamiento': '1TB SSD',
        'GPU': 'Integrada 40-core',
        'Batería': 'Hasta 22 horas',
      }),
    },
  })

  await prisma.product.upsert({
    where: { slug: 'airpods-pro-2' },
    update: {},
    create: {
      name: 'AirPods Pro 2',
      slug: 'airpods-pro-2',
      description: 'Auriculares inalámbricos con cancelación activa de ruido y sonido espacial personalizado.',
      price: 249.99,
      stock: 100,
      categoryId: headphones.id,
      featured: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800',
      ]),
      specs: JSON.stringify({
        'Cancelación de ruido': 'Activa',
        'Batería': 'Hasta 6 horas (30 con estuche)',
        'Resistencia': 'IPX4',
        'Conexión': 'Bluetooth 5.3',
        'Micrófonos': 'Dual beamforming',
      }),
    },
  })

  await prisma.product.upsert({
    where: { slug: 'apple-watch-ultra' },
    update: {},
    create: {
      name: 'Apple Watch Ultra',
      slug: 'apple-watch-ultra',
      description: 'Reloj inteligente diseñado para aventuras extremas con GPS de precisión y resistencia al agua.',
      price: 799.99,
      stock: 40,
      categoryId: smartwatch.id,
      featured: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      ]),
      specs: JSON.stringify({
        'Pantalla': '49mm Always-On Retina',
        'Resistencia': 'WR100 (100m)',
        'GPS': 'Dual-frequency',
        'Batería': 'Hasta 60 horas',
        'Sensores': 'Oxímetro, ECG, Temperatura',
      }),
    },
  })

  await prisma.product.upsert({
    where: { slug: 'samsung-galaxy-s24' },
    update: {},
    create: {
      name: 'Samsung Galaxy S24 Ultra',
      slug: 'samsung-galaxy-s24',
      description: 'Smartphone flagship con S Pen, cámara de 200MP y pantalla Dynamic AMOLED 2X.',
      price: 1199.99,
      stock: 60,
      categoryId: smartphones.id,
      featured: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800',
      ]),
      specs: JSON.stringify({
        'Pantalla': '6.8 pulgadas Dynamic AMOLED 2X',
        'Procesador': 'Snapdragon 8 Gen 3',
        'RAM': '12GB',
        'Almacenamiento': '256GB',
        'Cámara': '200MP + 50MP + 12MP + 10MP',
        'Batería': '5000 mAh',
      }),
    },
  })

  console.log('✅ Datos de ejemplo creados exitosamente!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })



