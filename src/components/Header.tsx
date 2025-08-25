import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {
  return (
    <header className='header d-f jc-sb align-center'>
      <div className="d-f align-center">
        <div><Link to='/'><img src="/images/logo.svg" alt="Logo" /></Link> </div>
        <nav>
          <ul className="header-nav d-f">
            <li className="header-nav-item"><Link to="/about">About</Link></li>
            <li className="header-nav-item"><Link to="/classes">Classes</Link></li>
            <li className="header-nav-item"><Link to="/teachers">Teachers</Link></li>
            <li className="header-nav-item"><Link to="/events">Events</Link></li>
            <li className="header-nav-item"><Link to="/blog">Blog</Link></li>
          </ul>
        </nav>
      </div>
      <Link to="/contact" className="header-contact">Contact</Link>
    </header>
  )
}

export default Header