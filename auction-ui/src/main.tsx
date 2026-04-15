import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import React from 'react'
import { SportProvider } from './context/SportContext.tsx'

createRoot(document.getElementById('root')!).render(
<React.StrictMode>
  <SportProvider>
    <App />
  </SportProvider>
</React.StrictMode>
)
