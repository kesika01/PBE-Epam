import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@epam/uui-components/styles.css'
import '@epam/uui/styles.css'
import '@epam/assets/css/theme/theme_loveship.css'
import './styles/global.css'
import App from './App.tsx'

document.documentElement.classList.add('uui-theme-loveship')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
