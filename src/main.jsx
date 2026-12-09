import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LevelOne from './pages/LevelOne'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LevelOne />
  </StrictMode>,
)
