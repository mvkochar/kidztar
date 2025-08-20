import './Header.css'

const Header = () => {
  return (
    <header className='header d-f jc-sb align-center'>
        <div className="d-f align-center">
            <div><img src="/images/logo.svg" alt="Logo" /></div>
            <nav>
                <ul className="header-nav d-f">
                    <li className="header-nav-item"><a href="">About</a></li>
                    <li className="header-nav-item"><a href="">Classes</a></li>
                    <li className="header-nav-item"><a href="">Teachers</a></li>
                    <li className="header-nav-item"><a href="">Events</a></li>
                    <li className="header-nav-item"><a href="">Blog</a></li>
                </ul>
            </nav>
        </div>
        <a href="" className="header-contact">Contact</a>
    </header>
  )
}

export default Header