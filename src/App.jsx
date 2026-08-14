import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import Blog from './pages/Blog/Blog'
import Career from './pages/Career/Career'
import Contact from './pages/Contact/Contact'
import Home from './pages/Home/Home'
import Skills from './pages/Skills/Skills'
import './App.css'

function App() {
  return (
    <BrowserRouter><div className="site-shell"><Navbar /><main><Routes><Route path="/" element={<Home />} /><Route path="/career" element={<Career />} /><Route path="/skills" element={<Skills />} /><Route path="/blog" element={<Blog />} /><Route path="/contact" element={<Contact />} /></Routes></main><Footer /></div></BrowserRouter>
  )
}

export default App
