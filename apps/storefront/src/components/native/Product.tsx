import { ImageSkeleton } from '@/components/native/icons'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import Link from 'next/link'

export const ProductGrid = ({ products }: { products: any[] }) => {
   return (
      <div className="mb-4 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
         {products.map((product) => (
            <Product product={product} key={product.id} />
         ))}
      </div>
   )
}

export const ProductSkeletonGrid = () => {
   return (
      <div className="mb-4 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
         {[...Array(8)].map((_, i) => (
            <ProductSkeleton key={i} />
         ))}
      </div>
   )
}

export const Product = ({ product }: { product: any }) => {
   const hasDiscount = Number(product?.discount) > 0
   const finalPrice = Number(product?.price ?? 0) - Number(product?.discount ?? 0)
   const categoryTitle = product?.categories?.[0]?.title
   const imageSrc = product?.images?.[0]

   return (
      <Link href={`/products/${product.id}`} className="group flex flex-col">
         <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-border/80 bg-secondary">
            {imageSrc ? (
               <Image
                  src={imageSrc}
                  alt={product?.title ?? 'Atelier Kora object'}
                  fill
                  sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
               />
            ) : (
               <div className="flex h-full w-full items-center justify-center">
                  <ImageSkeleton />
               </div>
            )}

            {hasDiscount && (
               <span className="absolute left-3 top-3 rounded-full bg-umber px-2.5 py-0.5 text-[11px] font-medium text-umber-foreground">
                  Save ${Number(product.discount).toFixed(0)}
               </span>
            )}
            {!product?.isAvailable && (
               <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-0.5 text-[11px] font-medium text-foreground border border-border">
                  Waitlist
               </span>
            )}
         </div>

         <div className="mt-3.5 flex flex-col gap-1">
            <div className="flex items-start justify-between gap-3">
               <h3 className="font-sans text-[15px] font-medium leading-snug text-foreground group-hover:text-olive transition-colors">
                  {product.title}
               </h3>
               <div className="flex-shrink-0 text-right tabular-nums text-[14px]">
                  {product?.isAvailable ? (
                     hasDiscount ? (
                        <div className="flex items-center gap-1.5">
                           <span className="text-xs text-muted-foreground line-through">
                              ${Number(product.price).toFixed(0)}
                           </span>
                           <span className="font-medium text-foreground">
                              ${finalPrice.toFixed(0)}
                           </span>
                        </div>
                     ) : (
                        <span className="font-medium text-foreground">
                           ${Number(product.price).toFixed(0)}
                        </span>
                     )
                  ) : (
                     <Badge
                        variant="secondary"
                        className="text-[11px] font-normal"
                     >
                        Sold out
                     </Badge>
                  )}
               </div>
            </div>
            <p className="text-xs text-muted-foreground">
               {[product?.brand?.title, categoryTitle].filter(Boolean).join(' · ')}
            </p>
         </div>
      </Link>
   )
}

export function ProductSkeleton() {
   return (
      <div className="animate-pulse flex flex-col">
         <div className="aspect-[4/5] w-full rounded-lg border border-border bg-secondary" />
         <div className="mt-3.5 flex justify-between gap-4">
            <div className="h-4 w-2/3 rounded bg-secondary" />
            <div className="h-4 w-12 rounded bg-secondary" />
         </div>
         <div className="mt-2 h-3 w-1/3 rounded bg-secondary" />
      </div>
   )
}
