import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './consoleNotice'
import App from './App'
import { SettingsProvider } from './settings'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <App />
    </SettingsProvider>
  </StrictMode>
)
