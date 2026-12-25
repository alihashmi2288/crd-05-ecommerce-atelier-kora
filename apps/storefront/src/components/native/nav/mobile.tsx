'use client'

import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { docsConfig } from '@/config/docs'
import config from '@/config/site'
import { cn } from '@/lib/utils'
import { MenuIcon } from 'lucide-react'
import Link, { LinkProps } from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function MobileNav() {
   const [open, setOpen] = useState(false)

   return (
      <div className="flex items-center gap-2 md:hidden">
         <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
               <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-foreground"
                  aria-label="Open navigation menu"
               >
                  <MenuIcon className="h-5 w-5" />
               </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0 bg-background">
               <MobileLink
                  href="/"
                  className="flex items-center gap-2.5 px-6 pt-2"
                  onOpenChange={setOpen}
               >
                  <span className="h-2.5 w-2.5 rounded-full bg-olive" aria-hidden="true" />
                  <span className="font-display text-lg font-medium tracking-tight">
                     {config.name}
                  </span>
               </MobileLink>
               <ScrollArea className="my-6 h-[calc(100vh-8rem)] pb-10 px-6">
                  <div className="flex flex-col space-y-4">
                     {docsConfig.sidebarNav.map((item) => (
                        <MobileLink
                           key={item.href}
                           href={item.href ?? '/products'}
                           onOpenChange={setOpen}
                           className="text-base font-normal text-foreground hover:text-olive transition-colors border-b border-border/60 pb-3"
                        >
                           {item.title}
                        </MobileLink>
                     ))}
                  </div>
               </ScrollArea>
            </SheetContent>
         </Sheet>
         <Link href="/" className="font-display text-base font-medium tracking-tight">
            {config.name}
         </Link>
      </div>
   )
}

interface MobileLinkProps extends LinkProps {
   onOpenChange?: (open: boolean) => void
   children: React.ReactNode
   className?: string
}

function MobileLink({
   href,
   onOpenChange,
   className,
   children,
   ...props
}: MobileLinkProps) {
   const router = useRouter()
   return (
      <Link
         href={href}
         onClick={() => {
            router.push(href.toString())
            onOpenChange?.(false)
         }}
         className={cn(className)}
         {...props}
      >
         {children}
      </Link>
   )
}
