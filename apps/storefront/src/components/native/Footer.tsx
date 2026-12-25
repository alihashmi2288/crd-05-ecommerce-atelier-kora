import config from '@/config/site'
import { InstagramIcon, MailIcon } from 'lucide-react'
import Link from 'next/link'

const columns = [
   {
      label: 'Collections',
      links: [
         { label: 'All Objects', url: '/products' },
         { label: 'Ceramics', url: '/products?category=Ceramics' },
         { label: 'Tableware', url: '/products?category=Tableware' },
         { label: 'Lighting', url: '/products?category=Lighting' },
         { label: 'Textiles', url: '/products?category=Textiles' },
      ],
   },
   {
      label: 'Studio',
      links: [
         { label: 'Journal', url: '/blog' },
         { label: 'Shopping Bag', url: '/cart' },
         { label: 'Wishlist', url: '/wishlist' },
         { label: 'Privacy Policy', url: '/privacy' },
      ],
   },
   {
      label: 'Client Care',
      links: [
         { label: 'Sign In', url: '/login' },
         { label: 'Care & Kiln Guide', url: '/blog/the-quiet-geometry-of-stoneware' },
         { label: 'Shipping & Returns', url: '/privacy' },
      ],
   },
]

export default function Footer() {
   return (
      <footer className="mt-24 w-full border-t border-border bg-secondary/40">
         <div className="px-5 sm:px-8 md:px-14 lg:px-20 xl:px-28 2xl:px-40 py-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
               <div className="md:col-span-5">
                  <Link
                     href="/"
                     className="inline-flex items-center gap-2.5 text-foreground"
                  >
                     <span className="h-2.5 w-2.5 rounded-full bg-olive" aria-hidden="true" />
                     <span className="font-display text-xl font-medium tracking-tight">
                        {config.name}
                     </span>
                  </Link>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                     Quiet homeware, wheel-thrown ceramics, and tactile everyday
                     objects produced in small batches with independent studios.
                  </p>
                  <div className="mt-6 flex items-center gap-4 text-muted-foreground">
                     <a
                        href={config.links.instagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Atelier Kora Instagram"
                        className="hover:text-foreground transition-colors"
                     >
                        <InstagramIcon className="h-4 w-4" />
                     </a>
                     <a
                        href={`mailto:${config.links.email}`}
                        aria-label="Email Atelier Kora"
                        className="hover:text-foreground transition-colors"
                     >
                        <MailIcon className="h-4 w-4" />
                     </a>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
                  {columns.map(({ label, links }) => (
                     <div key={label}>
                        <h3 className="font-sans text-xs font-semibold tracking-wider text-foreground">
                           {label}
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                           {links.map((link) => (
                              <li key={link.label}>
                                 <Link
                                    href={link.url}
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                 >
                                    {link.label}
                                 </Link>
                              </li>
                           ))}
                        </ul>
                     </div>
                  ))}
               </div>
            </div>

            <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
               <p>© {new Date().getFullYear()} {config.name}. All rights reserved.</p>
               <p>
                  Concept &amp; Build by{' '}
                  <span className="font-medium text-foreground">
                     Creative Realm Designs
                  </span>{' '}
                  · Customizable Template
               </p>
            </div>
         </div>
      </footer>
   )
}
