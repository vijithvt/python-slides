import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Episode2 from './Episode2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Episode2 />
  </StrictMode>,
)
