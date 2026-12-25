import { ModalProvider } from '@/providers/modal-provider'
import { ThemeProvider } from '@/providers/theme-provider'
import { ToastProvider } from '@/providers/toast-provider'
import { DM_Sans, Fraunces } from 'next/font/google'

import './globals.css'

const dmSans = DM_Sans({
   subsets: ['latin'],
   weight: ['400', '500', '600', '700'],
   variable: '--font-dm-sans',
   display: 'swap',
})

const fraunces = Fraunces({
   subsets: ['latin'],
   weight: ['400', '500', '600'],
   variable: '--font-fraunces',
   display: 'swap',
})

export const metadata = {
   title: {
      default: 'Atelier Kora — Minimalist Homeware & Ceramics',
      template: '%s | Atelier Kora',
   },
   description:
      'Wheel-thrown stoneware, brushed ash wood, and mineral-dyed linen crafted in small studio runs for quiet everyday living.',
   keywords: [
      'Atelier Kora',
      'minimalist homeware',
      'stoneware ceramics',
      'architectural objects',
      'linen tableware',
   ],
   authors: [{ name: 'Creative Realm Designs' }],
   creator: 'Creative Realm Designs',
   publisher: 'Atelier Kora',
}

export default async function RootLayout({
   children,
}: {
   children: React.ReactNode
}) {
   return (
      <html
         lang="en"
         suppressHydrationWarning
         className={`${dmSans.variable} ${fraunces.variable}`}
      >
         <body className="font-sans bg-background text-foreground min-h-screen flex flex-col">
            <ThemeProvider
               attribute="class"
               defaultTheme="light"
               enableSystem
               disableTransitionOnChange
            >
               <ToastProvider />
               <ModalProvider />
               {children}
            </ThemeProvider>
         </body>
      </html>
   )
}
