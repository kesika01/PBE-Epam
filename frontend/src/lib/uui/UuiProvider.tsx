import { useMemo, type ReactNode } from 'react'
import type { createBrowserRouter } from 'react-router-dom'
import { UuiContext, useUuiServices } from '@epam/uui-core'
import { Snackbar } from '@epam/uui'
import { createUuiRouter } from './uuiRouter'

interface UuiProviderProps {
  router: ReturnType<typeof createBrowserRouter>
  children: ReactNode
}

export function UuiProvider({ router, children }: UuiProviderProps) {
  const uuiRouter = useMemo(() => createUuiRouter(router), [router])
  const { services } = useUuiServices({ router: uuiRouter })

  return (
    <UuiContext.Provider value={services}>
      {children}
      <Snackbar />
    </UuiContext.Provider>
  )
}
