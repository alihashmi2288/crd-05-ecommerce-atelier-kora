import Footer from '@/components/native/Footer'
import Header from '@/components/native/nav/parent'
import { CartContextProvider } from '@/state/Cart'
import { UserContextProvider } from '@/state/User'

export default async function StoreLayout({
   children,
}: {
   children: React.ReactNode
}) {
   return (
      <UserContextProvider>
         <CartContextProvider>
            <div className="flex min-h-screen flex-col">
               <Header />
               <main className="flex-1 w-full px-5 sm:px-8 md:px-14 lg:px-20 xl:px-28 2xl:px-40">
                  {children}
               </main>
               <Footer />
            </div>
            <div
               className="fixed bottom-4 right-4 z-40 pointer-events-auto"
               aria-label="Template attribution"
            >
               <div className="rounded-full border border-border bg-card/95 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-muted-foreground backdrop-blur-sm">
                  Customizable Demo · Creative Realm Designs
               </div>
            </div>
         </CartContextProvider>
      </UserContextProvider>
   )
}
