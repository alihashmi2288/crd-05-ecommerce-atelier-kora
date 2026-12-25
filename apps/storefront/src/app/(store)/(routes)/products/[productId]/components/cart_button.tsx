'use client'

import { Spinner } from '@/components/native/icons'
import { Button } from '@/components/ui/button'
import { useAuthenticated } from '@/hooks/useAuthentication'
import { getCountInCart, getLocalCart } from '@/lib/cart'
import { useCartContext } from '@/state/Cart'
import { MinusIcon, PlusIcon, ShoppingBagIcon, X } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function CartButton({ product }: { product: any }) {
   const { authenticated } = useAuthenticated()
   const { cart, dispatchCart } = useCartContext()
   const [fetchingCart, setFetchingCart] = useState(false)

   async function onAddToCart() {
      try {
         setFetchingCart(true)
         const count = getCountInCart({
            cartItems: cart?.items,
            productId: product?.id,
         })

         if (authenticated) {
            const response = await fetch(`/api/cart`, {
               method: 'POST',
               body: JSON.stringify({
                  productId: product?.id,
                  count: count + 1,
               }),
               cache: 'no-store',
               headers: { 'Content-Type': 'application/json' },
            })
            if (response.ok) {
               const json = await response.json()
               dispatchCart(json)
               toast.success('Added to bag')
               return
            }
         }

         const currentItems = Array.isArray(cart?.items)
            ? [...cart.items]
            : Array.isArray((getLocalCart() as any)?.items)
              ? [...(getLocalCart() as any).items]
              : []

         const idx = currentItems.findIndex(
            (item: any) => item.productId === product?.id
         )
         if (idx > -1) {
            currentItems[idx] = {
               ...currentItems[idx],
               count: currentItems[idx].count + 1,
            }
         } else {
            currentItems.push({
               productId: product?.id,
               product,
               count: 1,
            })
         }

         dispatchCart({ items: currentItems })
         toast.success(`Added ${product?.title} to bag`)
      } catch (error) {
         console.error({ error })
      } finally {
         setFetchingCart(false)
      }
   }

   async function onRemoveFromCart() {
      try {
         setFetchingCart(true)
         const count = getCountInCart({
            cartItems: cart?.items,
            productId: product?.id,
         })

         if (authenticated) {
            const response = await fetch(`/api/cart`, {
               method: 'POST',
               body: JSON.stringify({
                  productId: product?.id,
                  count: Math.max(0, count - 1),
               }),
               cache: 'no-store',
               headers: { 'Content-Type': 'application/json' },
            })
            if (response.ok) {
               const json = await response.json()
               dispatchCart(json)
               return
            }
         }

         const currentItems = Array.isArray(cart?.items) ? [...cart.items] : []
         const nextItems = currentItems
            .map((item: any) =>
               item.productId === product?.id
                  ? { ...item, count: item.count - 1 }
                  : item
            )
            .filter((item: any) => item.count > 0)

         dispatchCart({ items: nextItems })
      } catch (error) {
         console.error({ error })
      } finally {
         setFetchingCart(false)
      }
   }

   if (fetchingCart) {
      return (
         <Button disabled className="rounded-full px-6">
            <Spinner />
         </Button>
      )
   }

   const count = getCountInCart({
      cartItems: cart?.items,
      productId: product?.id,
   })

   if (count === 0) {
      return (
         <Button
            className="rounded-full px-7 h-10 flex gap-2"
            onClick={onAddToCart}
         >
            <ShoppingBagIcon className="h-4 w-4" />
            Add to Bag
         </Button>
      )
   }

   return (
      <div className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/40 p-1">
         <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={onRemoveFromCart}
            aria-label="Decrease quantity"
         >
            {count === 1 ? (
               <X className="h-3.5 w-3.5" />
            ) : (
               <MinusIcon className="h-3.5 w-3.5" />
            )}
         </Button>
         <span className="min-w-[2rem] text-center text-sm font-medium tabular-nums">
            {count}
         </span>
         <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={onAddToCart}
            aria-label="Increase quantity"
         >
            <PlusIcon className="h-3.5 w-3.5" />
         </Button>
      </div>
   )
}
