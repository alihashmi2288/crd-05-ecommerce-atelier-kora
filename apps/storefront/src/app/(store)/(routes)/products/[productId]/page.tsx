import Carousel from '@/components/native/Carousel'
import { getProductById } from '@/lib/catalog'
import { isVariableValid } from '@/lib/utils'
import { ChevronRightIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { DataSection } from './components/data'

type Props = {
   params: { productId: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
   const product = await getProductById(params.productId)

   if (!product) {
      return { title: 'Object Not Found' }
   }

   return {
      title: product.title,
      description: product.description,
      keywords: product.keywords,
      openGraph: {
         images: product.images,
      },
   }
}

export default async function Product({ params }: Props) {
   const product = await getProductById(params.productId)

   if (!isVariableValid(product)) {
      notFound()
   }

   return (
      <div className="py-6">
         <Breadcrumbs product={product} />
         <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
            <div className="md:col-span-7">
               <Carousel images={product.images} />
            </div>
            <div className="md:col-span-5">
               <DataSection product={product} />
            </div>
         </div>
      </div>
   )
}

const Breadcrumbs = ({ product }: { product: any }) => {
   return (
      <nav className="flex text-muted-foreground" aria-label="Breadcrumb">
         <ol className="inline-flex items-center gap-2 text-xs sm:text-sm">
            <li>
               <Link href="/" className="hover:text-foreground transition-colors">
                  Home
               </Link>
            </li>
            <li className="flex items-center gap-2">
               <ChevronRightIcon className="h-3.5 w-3.5" />
               <Link
                  className="hover:text-foreground transition-colors"
                  href="/products"
               >
                  Shop
               </Link>
            </li>
            <li aria-current="page" className="flex items-center gap-2">
               <ChevronRightIcon className="h-3.5 w-3.5" />
               <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">
                  {product?.title}
               </span>
            </li>
         </ol>
      </nav>
   )
}
