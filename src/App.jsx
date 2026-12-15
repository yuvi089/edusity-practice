
import Nav from './Components/Navbar/Nav'
import { Route , Routes } from 'react-router-dom'
import Home from './Components/Pages/Home/Home'
import Program from './Components/Pages/Program/Program'
import About from './Components/Pages/About/About'
import Campus from './Components/Pages/Campus/Campus'
import Testmonials from './Components/Pages/Testimonials/Testmonials'
import Contact from './Components/Pages/Contact/Contact'

function App() {

  return (
    <div>
    <Nav />
    <Routes className='container'>
      <Route path='/' element={<Home/>}>Home</Route>
      <Route path='/program' element={<Program/>}>Program</Route>
      <Route path='/about' element={<About/>}>About Us</Route>
      <Route path='/campus' element={<Campus/>}>Campus</Route>
      <Route path='/testimonials' element={<Testmonials/>}>Testmonials</Route>
      <Route path='/contact' element={<Contact/>}>Contact</Route>
    </Routes>
    </div>
  )
}

export default App
