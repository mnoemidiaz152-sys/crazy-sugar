import { NavLink } from 'react-router-dom'
import './Header.css'

function Header() {
    return (
        <header className="site-header">
            <div className="site-header__inner">
                <NavLink to="/" className="site-header__brand">
                  <span className="brand-blob" aria-hidden="true"></span>
                  <span className="brand-text">CRAZY <em>Sugar Café</em></span>
                </NavLink>

                <nav className="site-header__nav" aria-label="Navegación principal">
                    <NavLink to="/" end className={({ isActive}) => isActive ? 'nav-link na-link--active' : 'nav-link'}>
                       Inicio
                    </NavLink>
                    <NavLink to="/blog" className={({ isActive }) => isActive ? 'nav-link nav-link--active' : 'nav-link'}>
                       Blog
                    </NavLink>
               </nav>
            </div>
        </header> 
    )
}
export default Header