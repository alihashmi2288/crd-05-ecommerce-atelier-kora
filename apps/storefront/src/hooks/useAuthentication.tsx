'use client'

import { validateBoolean } from '@/lib/utils'
import { useEffect, useState } from 'react'

export function useAuthenticated() {
   const [authenticated, setAuthenticated] = useState<boolean>(false)

   useEffect(() => {
      try {
         if (typeof document !== 'undefined') {
            const cookies = document.cookie.split(';')
            const loggedInEntry = cookies.find((cookie) =>
               cookie.trim().startsWith('logged-in=')
            )
            const loggedInValue = loggedInEntry?.split('=')[1]?.trim() === 'true'
            setAuthenticated(loggedInValue)
         }
      } catch {
         setAuthenticated(false)
      }
   }, [])

   return { authenticated: validateBoolean(authenticated, true) }
}
