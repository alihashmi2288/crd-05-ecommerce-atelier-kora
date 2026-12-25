'use client'

import { useAuthenticated } from '@/hooks/useAuthentication'
import { isVariableValid } from '@/lib/utils'
import React, { createContext, useContext, useEffect, useState } from 'react'

const UserContext = createContext({
   user: null as any,
   loading: true,
   refreshUser: () => {},
})

export const useUserContext = () => {
   return useContext(UserContext)
}

export const UserContextProvider = ({
   children,
}: {
   children: React.ReactNode
}) => {
   const { authenticated } = useAuthenticated()

   const [user, setUser] = useState<any>(null)
   const [loading, setLoading] = useState(true)

   const refreshUser = async () => {
      try {
         if (authenticated) {
            setLoading(true)

            const response = await fetch(`/api/profile`, {
               cache: 'no-store',
            })

            if (response.ok) {
               const json = await response.json()
               if (isVariableValid(json)) {
                  setUser(json)
               }
            }
            setLoading(false)
         }
      } catch {
         setLoading(false)
      }
   }

   useEffect(() => {
      async function fetchData() {
         try {
            const response = await fetch(`/api/profile`, {
               cache: 'no-store',
            })
            if (response.ok) {
               const json = await response.json()
               if (isVariableValid(json)) {
                  setUser(json)
               }
            }
         } catch {
            // Gracefully ignore when running without backend auth
         } finally {
            setLoading(false)
         }
      }

      if (authenticated) fetchData()
      else setLoading(false)
   }, [authenticated])

   return (
      <UserContext.Provider value={{ user, loading, refreshUser }}>
         {children}
      </UserContext.Provider>
   )
}
