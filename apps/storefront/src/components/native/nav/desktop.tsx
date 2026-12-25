'use client'

import {
   NavigationMenu,
   NavigationMenuContent,
   NavigationMenuItem,
   NavigationMenuLink,
   NavigationMenuList,
   NavigationMenuTrigger,
   navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import config from '@/config/site'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { forwardRef } from 'react'

const studios = [
   {
      title: 'Atelier Kora',
      href: '/products?brand=Atelier%20Kora',
      description: 'In-house wheel-thrown stoneware and everyday vessels.',
   },
   {
      title: 'Mori Studio',
      href: '/products?brand=Mori%20Studio',
      description: 'Hand-carved European ash wood trays and kitchenware.',
   },
   {
      title: 'Sable Linen',
      href: '/products?brand=Sable%20Linen',
      description: 'Heavyweight Belgian flax table textiles and throws.',
   },
   {
      title: 'Verge Glass',
      href: '/products?brand=Verge%20Glass',
      description: 'Mouth-blown borosilicate tumblers and lighting vessels.',
   },
]

export function MainNav() {
   return (
      <div className="hidden md:flex items-center gap-6">
         <Link
            href="/"
            className="flex items-center gap-2.5 text-foreground hover:opacity-80 transition-opacity"
         >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-olive" aria-hidden="true" />
            <span className="font-display text-lg font-medium tracking-tight">
               {config.name}
            </span>
         </Link>
         <NavMenu />
      </div>
   )
}

export function NavMenu() {
   return (
      <NavigationMenu>
         <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
               <Link href="/products" legacyBehavior passHref>
                  <NavigationMenuLink
                     className={cn(
                        navigationMenuTriggerStyle(),
                        'bg-transparent text-sm font-normal text-muted-foreground hover:text-foreground'
                     )}
                  >
                     Shop All
                  </NavigationMenuLink>
               </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
               <NavigationMenuTrigger className="bg-transparent text-sm font-normal text-muted-foreground hover:text-foreground">
                  Collections
               </NavigationMenuTrigger>
               <NavigationMenuContent>
                  <ul className="grid gap-3 p-4 md:w-[440px] lg:w-[540px] lg:grid-cols-[0.85fr_1fr]">
                     <li className="row-span-3">
                        <NavigationMenuLink asChild>
                           <Link
                              className="flex h-full w-full select-none flex-col justify-end rounded-md bg-secondary p-5 no-underline outline-none border border-border hover:border-foreground/20 transition-colors"
                              href="/products"
                           >
                              <div className="mb-1.5 font-display text-lg font-medium text-foreground">
                                 Permanent Edition
                              </div>
                              <p className="text-xs leading-relaxed text-muted-foreground">
                                 Small-batch ceramics, carved timber, and woven linen made to age gracefully.
                              </p>
                           </Link>
                        </NavigationMenuLink>
                     </li>
                     <ListItem href="/products?category=Ceramics" title="Ceramics">
                        Wheel-thrown bowls, vases, and morning vessels.
                     </ListItem>
                     <ListItem href="/products?category=Tableware" title="Tableware">
                        Stoneware dinner sets and smoked glassware.
                     </ListItem>
                     <ListItem href="/products?category=Lighting" title="Lighting">
                        Warm linen-shaded lamps and scented vessels.
                     </ListItem>
                  </ul>
               </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
               <NavigationMenuTrigger className="bg-transparent text-sm font-normal text-muted-foreground hover:text-foreground">
                  Makers
               </NavigationMenuTrigger>
               <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-2 p-4 md:w-[500px] md:grid-cols-2">
                     {studios.map((studio) => (
                        <ListItem
                           key={studio.title}
                           title={studio.title}
                           href={studio.href}
                        >
                           {studio.description}
                        </ListItem>
                     ))}
                  </ul>
               </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
               <Link href="/blog" legacyBehavior passHref>
                  <NavigationMenuLink
                     className={cn(
                        navigationMenuTriggerStyle(),
                        'bg-transparent text-sm font-normal text-muted-foreground hover:text-foreground'
                     )}
                  >
                     Journal
                  </NavigationMenuLink>
               </Link>
            </NavigationMenuItem>
         </NavigationMenuList>
      </NavigationMenu>
   )
}

const ListItem = forwardRef<
   React.ElementRef<'a'>,
   React.ComponentPropsWithoutRef<'a'>
>(({ className, title, children, href = '/products', ...props }, ref) => {
   return (
      <li>
         <NavigationMenuLink asChild>
            <Link
               href={href}
               ref={ref}
               className={cn(
                  'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary focus:bg-secondary',
                  className
               )}
               {...props}
            >
               <div className="text-sm font-medium leading-none text-foreground">
                  {title}
               </div>
               <p className="line-clamp-2 text-xs leading-snug text-muted-foreground mt-1">
                  {children}
               </p>
            </Link>
         </NavigationMenuLink>
      </li>
   )
})

ListItem.displayName = 'ListItem'
