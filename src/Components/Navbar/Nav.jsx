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
        <li><NavLink to='/Services'>Services</NavLink></li>
        <li><NavLink to='/Works'>Works</NavLink></li>
        <li><NavLink to='/testimonials'>Testmonials</NavLink></li>
        <li><NavLink to='/campus'>About us</NavLink></li>
        <li className='btn'><Link to='/contact'>Contact Us</Link></li>
      </ul>
      </div>
    </nav>
  )
}

export default Nav
