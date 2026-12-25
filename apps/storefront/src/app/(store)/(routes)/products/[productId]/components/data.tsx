import { Separator } from '@/components/native/separator'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

import CartButton from './cart_button'
import WishlistButton from './wishlist_button'

export const DataSection = async ({ product }: { product: any }) => {
   const hasDiscount = Number(product?.discount) > 0
   const finalPrice = Number(product?.price ?? 0) - Number(product?.discount ?? 0)
   const metadataEntries =
      product?.metadata && typeof product.metadata === 'object'
         ? Object.entries(product.metadata)
         : []

   return (
      <div className="w-full rounded-lg border border-border bg-card p-6 md:p-8 flex flex-col gap-5">
         <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
               {product?.brand?.title && (
                  <Link
                     href={`/products?brand=${encodeURIComponent(product.brand.title)}`}
                  >
                     <span className="text-xs font-medium text-olive hover:underline">
                        {product.brand.title}
                     </span>
                  </Link>
               )}
               {product?.categories?.map((cat: any, index: number) => (
                  <Link
                     key={index}
                     href={`/products?category=${encodeURIComponent(cat.title)}`}
                  >
                     <Badge
                        variant="outline"
                        className="rounded-full text-[11px] font-normal text-muted-foreground hover:text-foreground"
                     >
                        {cat.title}
                     </Badge>
                  </Link>
               ))}
            </div>

            <h1 className="font-display text-2xl md:text-3xl font-normal tracking-tight text-foreground">
               {product.title}
            </h1>

            <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
               {hasDiscount ? (
                  <>
                     <span className="text-xl font-medium text-foreground">
                        ${finalPrice.toFixed(2)}
                     </span>
                     <span className="text-sm text-muted-foreground line-through">
                        ${Number(product.price).toFixed(2)}
                     </span>
                     <Badge className="rounded-full bg-umber text-umber-foreground text-[11px]">
                        Save ${Number(product.discount).toFixed(0)}
                     </Badge>
                  </>
               ) : (
                  <span className="text-xl font-medium text-foreground">
                     ${Number(product.price).toFixed(2)}
                  </span>
               )}
            </div>
         </div>

         <Separator />

         <p className="text-sm leading-relaxed text-muted-foreground">
            {product.description}
         </p>

         {metadataEntries.length > 0 && (
            <dl className="grid grid-cols-2 gap-3 rounded-md bg-secondary/60 p-4 text-xs">
               {metadataEntries.map(([key, value]) => (
                  <div key={key}>
                     <dt className="capitalize text-muted-foreground">{key}</dt>
                     <dd className="mt-0.5 font-medium text-foreground">
                        {String(value)}
                     </dd>
                  </div>
               ))}
            </dl>
         )}

         <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {product?.isAvailable ? (
               <CartButton product={product} />
            ) : (
               <Badge variant="secondary" className="px-4 py-2 text-xs">
                  Currently Sold Out
               </Badge>
            )}
            <WishlistButton product={product} />
         </div>

         <p className="text-xs text-muted-foreground border-t border-border pt-4">
            Ships plastic-free in 2–4 business days. Complimentary returns within 30 days.
         </p>
      </div>
   )
}
