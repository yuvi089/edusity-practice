import './Nav.css'
import logo from '../../assets/logo.png'
import { NavLink , Link} from "react-router-dom";

const Nav = () => {
  return (
    <nav>
      <img src={logo}/>
      <div>
      <ul>
        <li><NavLink to='/'>Home</NavLink></li>
        <li><NavLink to='/program'>Program</NavLink></li>
        <li><NavLink to='/about'>About Us</NavLink></li>
        <li><NavLink to='/campus'>Campus</NavLink></li>
        <li><NavLink to='/testimonials'>Testmonials</NavLink></li>
        <li className='btn'><Link to='/contact'>Contact</Link></li>
      </ul>
      </div>
    </nav>
  )
}

export default Nav
