import { getBlogs, getProducts } from '@/lib/catalog'

const URL = process.env.NEXT_PUBLIC_URL ?? 'https://atelierkora.studio'

export default async function sitemap() {
   const [productsData, blogsData] = await Promise.all([
      getProducts(),
      getBlogs(),
   ])

   const products = productsData.map(({ id, updatedAt }) => ({
      url: `${URL}/products/${id}`,
      lastModified: updatedAt ?? new Date(),
   }))

   const blogs = blogsData.map(({ slug, updatedAt }) => ({
      url: `${URL}/blog/${slug}`,
      lastModified: updatedAt ?? new Date(),
   }))

   const routes = ['', '/products', '/blog', '/cart'].map((route) => ({
      url: `${URL}${route}`,
      lastModified: new Date().toISOString(),
   }))

   return [...routes, ...products, ...blogs]
}
