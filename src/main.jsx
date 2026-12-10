import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import LevelOne from './pages/LevelOne'
import Home from './pages'
import LevelTwo from './pages/LevelTwo'
import LevelThree from './pages/LevelThree'
import Result from './pages/Result'
import Rank from './pages/Rank'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' Component={Home}/>
      <Route path='/level-one' Component={LevelOne}/>
      <Route path='/level-two' Component={LevelTwo}/>
      <Route path='/level-three' Component={LevelThree}/>
      <Route path='/result' Component={Result}/>
      <Route path='/rank' Component={Rank}/>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
