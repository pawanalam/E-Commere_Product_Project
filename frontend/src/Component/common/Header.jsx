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

                <div className="site-account-actions">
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

                    <Link
                        className="site-profile-link"
                        to={isLoggedIn ? "/profile" : "/login"}
                        aria-label={isLoggedIn ? "Your profile" : "Sign in to view your profile"}
                        title={isLoggedIn ? "Your profile" : "Sign in to view your profile"}
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="8" r="3.5" />
                            <path d="M5.5 20c.7-3.5 3.1-5.3 6.5-5.3s5.8 1.8 6.5 5.3" />
                        </svg>
                    </Link>
                    <Link
                        className="site-admin-link"
                        to="/adminelogin"
                        aria-label="Open admin login"
                        title="Admin login"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                            <path d="M12 3l7 3v5c0 4.6-2.8 8.2-7 10-4.2-1.8-7-5.4-7-10V6l7-3z" />
                            <path d="M9.5 12.2l1.7 1.7 3.5-3.8" />
                        </svg>
                        <span>Admin</span>
                    </Link>
                </div>


            </nav >
        </header >
    )
}
