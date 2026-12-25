'use client'

import { CommandMenu } from '@/components/composites/command'
import { MobileNav } from '@/components/native/nav/mobile'
import { UserNav } from '@/components/native/nav/user'
import { MainNav } from '@/components/native/nav/desktop'
import { Button } from '@/components/ui/button'
import {
   Sheet,
   SheetContent,
   SheetFooter,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from '@/components/ui/sheet'
import { useAuthenticated } from '@/hooks/useAuthentication'
import { useCartContext } from '@/state/Cart'
import {
   MinusIcon,
   MoonIcon,
   PlusIcon,
   ShoppingBagIcon,
   SunIcon,
   Trash2Icon,
   UserIcon,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
   const { authenticated } = useAuthenticated()

   return (
      <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/90 backdrop-blur-md">
         <div className="flex h-16 items-center justify-between px-5 sm:px-8 md:px-14 lg:px-20 xl:px-28 2xl:px-40">
            <MainNav />
            <MobileNav />
            <div className="flex items-center gap-2">
               <div className="hidden sm:block">
                  <CommandMenu />
               </div>
               <CartDrawer />
               <ThemeToggle />
               {authenticated ? <UserNav /> : <LoginLink />}
            </div>
         </div>
      </header>
   )
}

export function CartDrawer() {
   const { cart, dispatchCart } = useCartContext()
   const [open, setOpen] = useState(false)

   const items: any[] = Array.isArray(cart?.items) ? cart.items : []
   const totalCount = items.reduce((sum, item) => sum + (item?.count ?? 0), 0)
   const subtotal = items.reduce((sum, item) => {
      const price = (item?.product?.price ?? 0) - (item?.product?.discount ?? 0)
      return sum + price * (item?.count ?? 0)
   }, 0)

   function updateQty(productId: string, delta: number) {
      const nextItems = items
         .map((item) =>
            item.productId === productId
               ? { ...item, count: (item.count ?? 0) + delta }
               : item
         )
         .filter((item) => item.count > 0)
      dispatchCart({ items: nextItems })
   }

   function removeItem(productId: string) {
      const nextItems = items.filter((item) => item.productId !== productId)
      dispatchCart({ items: nextItems })
   }

   return (
      <Sheet open={open} onOpenChange={setOpen}>
         <SheetTrigger asChild>
            <Button
               size="icon"
               variant="outline"
               className="relative h-9 w-9 rounded-full border-border bg-card/80 hover:bg-secondary"
               aria-label="Open shopping bag"
            >
               <ShoppingBagIcon className="h-4 w-4" />
               {totalCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-olive px-1 text-[10px] font-medium tabular-nums text-olive-foreground">
                     {totalCount}
                  </span>
               )}
            </Button>
         </SheetTrigger>
         <SheetContent
            side="right"
            className="flex w-full flex-col sm:max-w-md bg-background border-l border-border"
         >
            <SheetHeader className="border-b border-border pb-4 text-left">
               <SheetTitle className="font-display text-xl font-medium">
                  Your Bag ({totalCount})
               </SheetTitle>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto py-4">
               {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center py-12">
                     <ShoppingBagIcon className="h-8 w-8 text-muted-foreground/50 mb-3" />
                     <p className="text-sm font-medium text-foreground">
                        Your bag is empty
                     </p>
                     <p className="mt-1 text-xs text-muted-foreground max-w-[220px]">
                        Explore wheel-thrown ceramics, tableware, and linen objects.
                     </p>
                     <Link href="/products" onClick={() => setOpen(false)}>
                        <Button className="mt-5 rounded-full px-6" size="sm">
                           Browse Objects
                        </Button>
                     </Link>
                  </div>
               ) : (
                  <ul className="divide-y divide-border">
                     {items.map((item) => {
                        const unitPrice =
                           (item?.product?.price ?? 0) -
                           (item?.product?.discount ?? 0)
                        const imageSrc = item?.product?.images?.[0]
                        return (
                           <li
                              key={item.productId}
                              className="flex gap-4 py-4 first:pt-0"
                           >
                              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-secondary border border-border">
                                 {imageSrc && (
                                    <Image
                                       src={imageSrc}
                                       alt={item?.product?.title ?? 'Object'}
                                       fill
                                       sizes="80px"
                                       className="object-cover"
                                    />
                                 )}
                              </div>
                              <div className="flex flex-1 flex-col justify-between">
                                 <div className="flex items-start justify-between gap-2">
                                    <Link
                                       href={`/products/${item.productId}`}
                                       onClick={() => setOpen(false)}
                                       className="text-sm font-medium leading-snug text-foreground hover:underline"
                                    >
                                       {item?.product?.title}
                                    </Link>
                                    <button
                                       type="button"
                                       onClick={() => removeItem(item.productId)}
                                       className="text-muted-foreground hover:text-destructive transition-colors p-1"
                                       aria-label={`Remove ${item?.product?.title}`}
                                    >
                                       <Trash2Icon className="h-3.5 w-3.5" />
                                    </button>
                                 </div>
                                 <div className="flex items-center justify-between mt-2">
                                    <div className="inline-flex items-center rounded-full border border-border bg-card">
                                       <button
                                          type="button"
                                          onClick={() => updateQty(item.productId, -1)}
                                          className="p-1.5 text-muted-foreground hover:text-foreground"
                                          aria-label="Decrease quantity"
                                       >
                                          <MinusIcon className="h-3 w-3" />
                                       </button>
                                       <span className="px-2 text-xs font-medium tabular-nums">
                                          {item.count}
                                       </span>
                                       <button
                                          type="button"
                                          onClick={() => updateQty(item.productId, 1)}
                                          className="p-1.5 text-muted-foreground hover:text-foreground"
                                          aria-label="Increase quantity"
                                       >
                                          <PlusIcon className="h-3 w-3" />
                                       </button>
                                    </div>
                                    <span className="text-sm font-medium tabular-nums text-foreground">
                                       ${(unitPrice * item.count).toFixed(2)}
                                    </span>
                                 </div>
                              </div>
                           </li>
                        )
                     })}
                  </ul>
               )}
            </div>

            {items.length > 0 && (
               <SheetFooter className="border-t border-border pt-4 flex-col sm:flex-col gap-3">
                  <div className="flex items-center justify-between w-full text-sm">
                     <span className="text-muted-foreground">Subtotal</span>
                     <span className="font-medium tabular-nums text-base text-foreground">
                        ${subtotal.toFixed(2)}
                     </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                     Shipping and duties calculated at checkout.
                  </p>
                  <div className="grid grid-cols-2 gap-2 w-full">
                     <Link
                        href="/cart"
                        onClick={() => setOpen(false)}
                        className="w-full"
                     >
                        <Button
                           variant="outline"
                           className="w-full rounded-full"
                        >
                           View Bag
                        </Button>
                     </Link>
                     <Link
                        href="/checkout"
                        onClick={() => setOpen(false)}
                        className="w-full"
                     >
                        <Button className="w-full rounded-full">Checkout</Button>
                     </Link>
                  </div>
               </SheetFooter>
            )}
         </SheetContent>
      </Sheet>
   )
}

function LoginLink() {
   return (
      <Link href="/login">
         <Button
            variant="outline"
            size="sm"
            className="h-9 rounded-full border-border bg-card/80 px-3.5 text-xs font-medium hover:bg-secondary gap-1.5"
         >
            <UserIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sign In</span>
         </Button>
      </Link>
   )
}

function ThemeToggle() {
   const { resolvedTheme, setTheme } = useTheme()

   return (
      <Button
         variant="outline"
         size="icon"
         className="h-9 w-9 rounded-full border-border bg-card/80 hover:bg-secondary"
         aria-label="Toggle color theme"
         onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      >
         {resolvedTheme === 'dark' ? (
            <SunIcon className="h-4 w-4" />
         ) : (
            <MoonIcon className="h-4 w-4" />
         )}
      </Button>
   )
}
