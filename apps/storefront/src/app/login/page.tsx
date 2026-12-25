import config from '@/config/site'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { UserAuthForm } from '../login/components/user-auth-form'

export const metadata: Metadata = {
   title: 'Sign In',
   description: 'Sign in to your Atelier Kora client account.',
}

export default function AuthenticationPage() {
   return (
      <div className="relative min-h-screen grid lg:grid-cols-2">
         <div className="relative hidden lg:flex flex-col justify-between p-10 bg-secondary border-r border-border overflow-hidden">
            <Image
               src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1400&q=80"
               alt="Atelier Kora stoneware studio"
               fill
               className="object-cover"
            />
            <div className="absolute inset-0 bg-black/35" />
            <Link
               href="/"
               className="relative z-20 inline-flex items-center gap-2.5 text-white"
            >
               <span className="h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />
               <span className="font-display text-xl font-medium tracking-tight">
                  {config.name}
               </span>
            </Link>
            <div className="relative z-20 max-w-md text-white">
               <blockquote className="space-y-2">
                  <p className="font-display text-2xl font-normal leading-snug">
                     &ldquo;Objects that ask for nothing more than to be held, used, and kept for years.&rdquo;
                  </p>
                  <footer className="text-xs text-white/80">
                     Atelier Kora · Kyoto &amp; Copenhagen
                  </footer>
               </blockquote>
            </div>
         </div>
         <div className="flex items-center justify-center p-8 bg-background">
            <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[360px]">
               <div className="flex flex-col space-y-2 text-center">
                  <Link
                     href="/"
                     className="lg:hidden font-display text-xl font-medium text-foreground mb-2"
                  >
                     {config.name}
                  </Link>
                  <h1 className="font-display text-3xl font-normal tracking-tight">
                     Sign In
                  </h1>
                  <p className="text-sm text-muted-foreground">
                     Enter your email to access saved objects and order history.
                  </p>
               </div>
               <UserAuthForm />
               <p className="px-4 text-center text-xs text-muted-foreground">
                  Demo storefront preview. Authentication connects when a database is configured.
               </p>
            </div>
         </div>
      </div>
   )
}
