import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

export default function Header() {

    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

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

                    <Link to={isLoggedIn ? "/products" : "/login"}>
                        Products
                    </Link>

                    <Link to={"/contact"}>
                        Contact-Us
                    </Link>
                </div>

                {
                    isLoggedIn ? (
                        <button className="site-login-link" onClick={handleLogout}>
                            Logout <span aria-hidden="true">→</span>
                        </button>
                    ) : (
                        <Link className="site-login-link" to="/login">
                            <span aria-hidden="true">→</span> Login
                        </Link>
                    )
                }
            </nav >
        </header >
    )
}
