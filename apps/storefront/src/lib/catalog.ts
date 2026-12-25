import {
   MOCK_BANNERS,
   MOCK_BLOGS,
   MOCK_BRANDS,
   MOCK_CATEGORIES,
   MOCK_PRODUCTS,
} from '@/lib/mock-data'
import prisma from '@/lib/prisma'

const hasDatabaseUrl = Boolean(
   process.env.DATABASE_URL &&
      !process.env.DATABASE_URL.includes('placeholder') &&
      process.env.DATABASE_URL.trim().length > 0
)

export async function getBanners(): Promise<any[]> {
   if (hasDatabaseUrl) {
      try {
         const rows = await prisma.banner.findMany()
         if (rows.length > 0) return rows
      } catch {
         // Graceful fallback to curated mock data
      }
   }
   return MOCK_BANNERS
}

export async function getBrands(): Promise<any[]> {
   if (hasDatabaseUrl) {
      try {
         const rows = await prisma.brand.findMany()
         if (rows.length > 0) return rows
      } catch {
         // Graceful fallback to curated mock data
      }
   }
   return MOCK_BRANDS
}

export async function getCategories(): Promise<any[]> {
   if (hasDatabaseUrl) {
      try {
         const rows = await prisma.category.findMany()
         if (rows.length > 0) return rows
      } catch {
         // Graceful fallback to curated mock data
      }
   }
   return MOCK_CATEGORIES
}

export async function getProducts(options?: {
   sort?: string
   isAvailable?: string
   brand?: string
   category?: string
   page?: number
}): Promise<any[]> {
   const page = Number(options?.page ?? 1)

   if (hasDatabaseUrl) {
      try {
         const orderBy =
            options?.sort === 'most_expensive'
               ? { price: 'desc' as const }
               : options?.sort === 'least_expensive'
                 ? { price: 'asc' as const }
                 : { orders: { _count: 'desc' as const } }

         const rows = await prisma.product.findMany({
            where: {
               isAvailable:
                  options?.isAvailable === 'true' || options?.sort
                     ? true
                     : undefined,
               brand: options?.brand
                  ? { title: { contains: options.brand, mode: 'insensitive' } }
                  : undefined,
               categories: options?.category
                  ? {
                       some: {
                          title: {
                             contains: options.category,
                             mode: 'insensitive',
                          },
                       },
                    }
                  : undefined,
            },
            orderBy,
            skip: (page - 1) * 12,
            take: 12,
            include: { brand: true, categories: true },
         })
         if (rows.length > 0) return rows
      } catch {
         // Graceful fallback to curated mock data
      }
   }

   let list = [...MOCK_PRODUCTS]

   if (options?.isAvailable === 'true') {
      list = list.filter((p) => p.isAvailable)
   }
   if (options?.brand) {
      const b = options.brand.toLowerCase()
      list = list.filter((p) => p.brand.title.toLowerCase().includes(b))
   }
   if (options?.category) {
      const c = options.category.toLowerCase()
      list = list.filter((p) =>
         p.categories.some((cat) => cat.title.toLowerCase().includes(c))
      )
   }

   switch (options?.sort) {
      case 'most_expensive':
         list.sort((a, b) => b.price - a.price)
         break
      case 'least_expensive':
         list.sort((a, b) => a.price - b.price)
         break
      default:
         list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))
         break
   }

   return list.slice((page - 1) * 12, page * 12)
}

export async function getProductById(productId: string): Promise<any | null> {
   if (hasDatabaseUrl) {
      try {
         const row = await prisma.product.findUnique({
            where: { id: productId },
            include: { brand: true, categories: true },
         })
         if (row) return row
      } catch {
         // Graceful fallback to curated mock data
      }
   }
   return MOCK_PRODUCTS.find((p) => p.id === productId) ?? null
}

export async function getBlogs(limit?: number): Promise<any[]> {
   if (hasDatabaseUrl) {
      try {
         const rows = await prisma.blog.findMany({
            include: { author: true },
            take: limit,
         })
         if (rows.length > 0) return rows
      } catch {
         // Graceful fallback to curated mock data
      }
   }
   return typeof limit === 'number' ? MOCK_BLOGS.slice(0, limit) : MOCK_BLOGS
}

export async function getBlogBySlug(slug: string): Promise<any | null> {
   if (hasDatabaseUrl) {
      try {
         const row = await prisma.blog.findUnique({
            where: { slug },
            include: { author: true },
         })
         if (row) return row
      } catch {
         // Graceful fallback to curated mock data
      }
   }
   return MOCK_BLOGS.find((b) => b.slug === slug) ?? null
}
