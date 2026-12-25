import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
    return (
        <header className="site-header">
            <nav className="site-navigation" aria-label="Main navigation">
                <a className="site-brand" href="#home" aria-label="Shoply home">
                    <span className="site-brand-mark" aria-hidden="true">S</span>
                    <span>Shpoee<span className="site-brand-period">.</span></span>
                </a>

                <div className="site-navigation-links">
                    <Link to={"/"}>
                        Home
                    </Link>

                    <Link to={"/about"}>
                        About
                    </Link>

                    <Link to={"/services"}>
                        Services
                    </Link>

                    <Link to={"/products"}>
                        Products
                    </Link>

                    <Link to={"/contact"}>
                        Contact-Us
                    </Link>
                </div>

                <Link className="site-login-link" to="/login">
                    Log in <span aria-hidden="true">→</span>
                </Link>
            </nav>
        </header>
    )
}
