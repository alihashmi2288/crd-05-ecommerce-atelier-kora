'use client'

import { Heading } from '@/components/native/heading'

import { CartGrid } from './components/grid'

export default function Cart() {
   return (
      <div className="py-6">
         <Heading
            title="Your Bag"
            description="Review selected objects before proceeding to checkout."
         />
         <CartGrid />
      </div>
   )
}
