import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const featured = searchParams.get('featured') === 'true'
    const categoryId = searchParams.get('categoryId')
    const categorySlug = searchParams.get('categoria')
    const limit = searchParams.get('limit')
    const searchQuery = searchParams.get('q')
    const minPrice = searchParams.get('min')
    const maxPrice = searchParams.get('max')
    const sortBy = searchParams.get('ordenar') || 'recientes'

    const where: any = {
      active: true,
    }

    if (featured) {
      where.featured = true
    }

    if (categoryId) {
      where.categoryId = categoryId
    }

    if (categorySlug) {
      const category = await prisma.category.findUnique({
        where: { slug: categorySlug },
      })
      if (category) {
        where.categoryId = category.id
      }
    }

    if (searchQuery) {
      where.OR = [
        { name: { contains: searchQuery, mode: 'insensitive' } },
        { description: { contains: searchQuery, mode: 'insensitive' } },
      ]
    }

    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) {
        where.price.gte = parseFloat(minPrice)
      }
      if (maxPrice) {
        where.price.lte = parseFloat(maxPrice)
      }
    }

    let orderBy: any = { createdAt: 'desc' }
    
    switch (sortBy) {
      case 'precio-asc':
        orderBy = { price: 'asc' }
        break
      case 'precio-desc':
        orderBy = { price: 'desc' }
        break
      case 'nombre-asc':
        orderBy = { name: 'asc' }
        break
      case 'nombre-desc':
        orderBy = { name: 'desc' }
        break
      default:
        orderBy = { createdAt: 'desc' }
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
      },
      orderBy,
      take: limit ? parseInt(limit) : undefined,
    })

    return NextResponse.json(products)
  } catch (error: any) {
    console.error('Error fetching products:', error)
    console.error('Error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
    })
    return NextResponse.json(
      { 
        error: 'Error fetching products',
        details: error?.message || 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const product = await prisma.product.create({
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
        price: parseFloat(body.price),
        stock: parseInt(body.stock),
        categoryId: body.categoryId,
        featured: body.featured || false,
        active: body.active !== undefined ? body.active : true,
        images: body.images || '[]',
        specs: body.specs || '{}',
      },
      include: {
        category: true,
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json({ error: 'Error creating product' }, { status: 500 })
  }
}
