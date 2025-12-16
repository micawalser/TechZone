import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Test connection
    await prisma.$connect()
    
    // Count products
    const productCount = await prisma.product.count()
    const categoryCount = await prisma.category.count()
    
    // Get a few products
    const products = await prisma.product.findMany({
      take: 3,
      include: {
        category: true,
      },
    })

    return NextResponse.json({
      success: true,
      connected: true,
      productCount,
      categoryCount,
      sampleProducts: products,
    })
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      connected: false,
      error: error?.message || 'Unknown error',
      details: error,
    }, { status: 500 })
  }
}



