import { Metadata } from 'next'
import { prisma } from '@/lib/prisma'

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: params.slug },
      include: { category: true },
    })

    if (!product) {
      return {
        title: 'Producto no encontrado',
        description: 'El producto que buscas no existe',
      }
    }

    const images = typeof product.images === 'string' 
      ? JSON.parse(product.images) 
      : product.images
    const imageUrl = images && images.length > 0 ? images[0] : '/og-image.jpg'

    return {
      title: product.name,
      description: product.description,
      openGraph: {
        title: product.name,
        description: product.description,
        images: [imageUrl],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: product.name,
        description: product.description,
        images: [imageUrl],
      },
    }
  } catch (error) {
    return {
      title: 'Producto',
      description: 'Detalles del producto',
    }
  }
}

