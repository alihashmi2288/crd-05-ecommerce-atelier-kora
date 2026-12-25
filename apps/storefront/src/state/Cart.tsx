'use client'

import { getLocalCart, writeLocalCart } from '@/lib/cart'
import { isVariableValid } from '@/lib/utils'
import { useUserContext } from '@/state/User'
import React, { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext({
   cart: { items: [] } as any,
   loading: true,
   refreshCart: () => {},
   dispatchCart: (_object: any) => {},
})

export const useCartContext = () => {
   return useContext(CartContext)
}

export const CartContextProvider = ({
   children,
}: {
   children: React.ReactNode
}) => {
   const { user } = useUserContext()

   const [cart, setCart] = useState<any>({ items: [] })
   const [loading, setLoading] = useState(true)

   const dispatchCart = async (nextCart: any) => {
      setCart(nextCart)
      writeLocalCart(nextCart)
   }

   const refreshCart = async () => {
      setLoading(true)

      if (isVariableValid(user)) {
         setCart(user?.cart ?? { items: [] })
         writeLocalCart(user?.cart ?? { items: [] })
      } else {
         setCart(getLocalCart() ?? { items: [] })
      }

      setLoading(false)
   }

   useEffect(() => {
      if (isVariableValid(user)) {
         setCart(user?.cart ?? { items: [] })
         writeLocalCart(user?.cart ?? { items: [] })
      } else {
         const local = getLocalCart()
         if (!isVariableValid(local)) {
            writeLocalCart({ items: [] })
            setCart({ items: [] })
         } else {
            setCart(local)
         }
      }

      setLoading(false)
   }, [user])

   return (
      <CartContext.Provider
         value={{ cart, loading, refreshCart, dispatchCart }}
      >
         {children}
      </CartContext.Provider>
   )
}
