import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import LevelOne from './pages/LevelOne'
import Home from './pages'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' Component={Home}/>
      <Route path='/level-one' Component={LevelOne}/>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
