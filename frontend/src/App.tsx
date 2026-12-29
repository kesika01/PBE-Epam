import { RouterProvider } from 'react-router-dom'
import { UuiProvider } from './lib/uui/UuiProvider'
import { router } from './router'

function App() {
  return (
    <UuiProvider router={router}>
      <RouterProvider router={router} />
    </UuiProvider>
  )
}

export default App
