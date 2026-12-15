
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
      <Route route='/' element={<Home/>}>Home</Route>
      <Route route='/program' element={<Program/>}>Program</Route>
      <Route route='/about' element={<About/>}>About Us</Route>
      <Route route='/campus' element={<Campus/>}>Campus</Route>
      <Route route='/testimonials' element={<Testmonials/>}>Testmonials</Route>
      <Route route='/contact' element={<Contact/>}>Contact</Route>
    </Routes>
    </div>
  )
}

export default App
