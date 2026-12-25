import { ProductGrid, ProductSkeletonGrid } from '@/components/native/Product'
import { Heading } from '@/components/native/heading'
import { Separator } from '@/components/native/separator'
import { getBrands, getCategories, getProducts } from '@/lib/catalog'
import { isVariableValid } from '@/lib/utils'

import {
   AvailableToggle,
   BrandCombobox,
   CategoriesCombobox,
   SortBy,
} from './components/options'

export const metadata = {
   title: 'Shop All Objects',
   description: 'Browse the full Atelier Kora collection of ceramics, tableware, lighting, and textiles.',
}

export default async function Products({ searchParams }: { searchParams: any }) {
   const { sort, isAvailable, brand, category, page = 1 } = searchParams ?? {}

   const [brands, categories, products] = await Promise.all([
      getBrands(),
      getCategories(),
      getProducts({ sort, isAvailable, brand, category, page: Number(page) }),
   ])

   return (
      <div className="py-6">
         <Heading
            title={category ? `${category}` : brand ? `${brand}` : 'All Objects'}
            description="Wheel-thrown stoneware, hand-carved wood, and mineral-dyed linen crafted in small batches."
         />
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            <SortBy initialData={sort} />
            <CategoriesCombobox
               initialCategory={category}
               categories={categories}
            />
            <BrandCombobox initialBrand={brand} brands={brands} />
            <AvailableToggle initialData={isAvailable} />
         </div>
         <Separator className="mb-8" />
         {isVariableValid(products) && products.length > 0 ? (
            <ProductGrid products={products} />
         ) : products?.length === 0 ? (
            <div className="rounded-lg border border-border bg-secondary/50 p-12 text-center">
               <p className="font-display text-xl text-foreground">
                  No objects match those filters
               </p>
               <p className="mt-2 text-sm text-muted-foreground">
                  Try clearing a category or availability filter to view the full collection.
               </p>
            </div>
         ) : (
            <ProductSkeletonGrid />
         )}
      </div>
   )
}
