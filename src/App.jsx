
import Nav from './Components/Navbar/Nav'
import { Route , Routes } from 'react-router-dom'
import Home from './Components/Pages/Home/Home'
import Servives from './Components/Pages/Services/Services'
import About from './Components/Pages/Works/Works'
import Campus from './Components/Pages/Campus/Campus'
import Testmonials from './Components/Pages/Testimonials/Testmonials'
import Contact from './Components/Pages/Contact/Contact'

function App() {

  return (
    <div>
    <Nav />
    <Routes className='container'>
      <Route path='/' element={<Home/>}>Home</Route>
      <Route path='/program' element={<Servives/>}>Servives</Route>
      <Route path='/about' element={<About/>}>About Us</Route>
      <Route path='/Works' element={<Campus/>}>Works</Route>
      <Route path='/testimonials' element={<Testmonials/>}>Testmonials</Route>
      <Route path='/contact' element={<Contact/>}>Contact</Route>
    </Routes>
    </div>
  )
}

export default App
