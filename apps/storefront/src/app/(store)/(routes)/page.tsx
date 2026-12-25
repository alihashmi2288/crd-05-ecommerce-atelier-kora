import {
   BlogPostGrid,
   BlogPostSkeletonGrid,
} from '@/components/native/BlogCard'
import { ProductGrid, ProductSkeletonGrid } from '@/components/native/Product'
import { Button } from '@/components/ui/button'
import { getBanners, getBlogs, getCategories, getProducts } from '@/lib/catalog'
import { isVariableValid } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

const COLLECTION_IMAGES: Record<string, string> = {
   Ceramics:
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=80',
   Tableware:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80',
   Lighting:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
   Textiles:
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80',
}

export default async function Index() {
   const [products, blogs, banners, categories] = await Promise.all([
      getProducts(),
      getBlogs(3),
      getBanners(),
      getCategories(),
   ])

   const hero = banners[0]
   const featuredProducts = products.slice(0, 8)
   const featuredCategories = categories.slice(0, 4)

   return (
      <div className="flex flex-col gap-20 py-8 md:py-12">
         {/* Editorial Hero */}
         <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 flex flex-col items-start">
               <p className="text-xs font-medium tracking-wide text-olive mb-4">
                  Autumn Studio Edition
               </p>
               <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-normal leading-[1.06] tracking-tight text-foreground">
                  {hero?.title ?? 'Quiet objects for daily ritual.'}
               </h1>
               <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                  {hero?.subtitle ??
                     'Wheel-thrown stoneware, brushed ash wood, and mineral-dyed linen crafted in small studio runs.'}
               </p>
               <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/products">
                     <Button className="rounded-full px-7 h-11 text-sm font-medium">
                        Explore Collection
                     </Button>
                  </Link>
                  <Link href="/products?category=Ceramics">
                     <Button
                        variant="outline"
                        className="rounded-full px-7 h-11 text-sm font-medium border-border bg-transparent hover:bg-secondary"
                     >
                        View Ceramics
                     </Button>
                  </Link>
               </div>
            </div>

            <div className="lg:col-span-7">
               <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg border border-border/80 bg-secondary">
                  <Image
                     src={
                        hero?.image ??
                        'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1800&q=85'
                     }
                     alt="Atelier Kora minimalist stoneware tableware on warm stone surface"
                     fill
                     priority
                     sizes="(min-width: 1024px) 58vw, 100vw"
                     className="object-cover"
                  />
               </div>
            </div>
         </section>

         {/* Curated Collections */}
         <section>
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
               <div>
                  <h2 className="font-display text-2xl md:text-3xl font-normal tracking-tight text-foreground">
                     Shop by Material &amp; Form
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                     Permanent silhouettes made across four partner studios.
                  </p>
               </div>
               <Link
                  href="/products"
                  className="text-sm font-medium text-foreground hover:text-olive transition-colors underline underline-offset-4 whitespace-nowrap"
               >
                  View all
               </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
               {featuredCategories.map((category) => (
                  <Link
                     key={category.id}
                     href={`/products?category=${encodeURIComponent(category.title)}`}
                     className="group relative aspect-[3/4] overflow-hidden rounded-lg border border-border/80 bg-secondary"
                  >
                     <Image
                        src={
                           COLLECTION_IMAGES[category.title] ??
                           'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80'
                        }
                        alt={`${category.title} collection`}
                        fill
                        sizes="(min-width: 1024px) 24vw, 48vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                     <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-display text-xl font-normal">
                           {category.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-white/80 line-clamp-1">
                           {category.description}
                        </p>
                     </div>
                  </Link>
               ))}
            </div>
         </section>

         {/* Featured Products Grid */}
         <section>
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
               <div>
                  <h2 className="font-display text-2xl md:text-3xl font-normal tracking-tight text-foreground">
                     Selected Objects
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                     Small-batch stoneware, carved ash, and washed Belgian flax.
                  </p>
               </div>
               <Link
                  href="/products"
                  className="text-sm font-medium text-foreground hover:text-olive transition-colors underline underline-offset-4 whitespace-nowrap"
               >
                  Shop all ({products.length})
               </Link>
            </div>
            {isVariableValid(featuredProducts) ? (
               <ProductGrid products={featuredProducts} />
            ) : (
               <ProductSkeletonGrid />
            )}
         </section>

         {/* Studio Statement Band */}
         <section className="rounded-lg border border-border bg-secondary/60 px-6 py-12 md:px-14 md:py-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-center">
               <div className="md:col-span-7">
                  <p className="text-xs font-medium tracking-wide text-olive mb-3">
                     Material Philosophy
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-normal leading-tight text-foreground">
                     Made slowly from clay, stone, and flax to settle naturally into lived-in rooms.
                  </h2>
               </div>
               <div className="md:col-span-5 flex flex-col gap-4 md:items-end md:text-right">
                  <p className="text-sm leading-relaxed text-muted-foreground max-w-sm">
                     Every piece ships in plastic-free molded pulp packaging directly from our studio shelf with a lifetime glazing warranty.
                  </p>
                  <Link href="/blog">
                     <Button
                        variant="outline"
                        className="rounded-full px-6 border-foreground/20 hover:bg-card"
                     >
                        Read the Journal
                     </Button>
                  </Link>
               </div>
            </div>
         </section>

         {/* Journal */}
         <section>
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
               <div>
                  <h2 className="font-display text-2xl md:text-3xl font-normal tracking-tight text-foreground">
                     From the Journal
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                     Notes on kiln firing, natural materials, and quiet interiors.
                  </p>
               </div>
               <Link
                  href="/blog"
                  className="text-sm font-medium text-foreground hover:text-olive transition-colors underline underline-offset-4 whitespace-nowrap"
               >
                  All essays
               </Link>
            </div>
            {isVariableValid(blogs) ? (
               <BlogPostGrid blogs={blogs} />
            ) : (
               <BlogPostSkeletonGrid />
            )}
         </section>
      </div>
   )
}
