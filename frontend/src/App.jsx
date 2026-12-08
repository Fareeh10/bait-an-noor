import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import Litarbiyah from './pages/Litarbiyah'
import Litahdib from './pages/Litahdib'
import './App.css'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/litarbiyah" element={<Litarbiyah />} />
        <Route path="/litahdib" element={<Litahdib />} />
      </Routes>
   
    </>
  )
}

export default App
