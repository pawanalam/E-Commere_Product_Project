import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import './Register.css'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    const navigate = useNavigate()

    const loginSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await axios.post('http://localhost:5000/api/login', {
                email,
                password
            })

            // Store JWT token
            localStorage.setItem("token", response.data.token);

            setMessage(response.data.message);

            setTimeout(() => {
                setError('')
                navigate(`/`)
            }, 3000);
        } catch (error) {
            setMessage('')
            setError(error.response?.data?.message || 'Unable to connect. Please try again.')
        }
    }

    return (
        <main className="register-page">
            <section className="register-card" aria-label="Log in to your account">
                <aside className="register-spotlight">
                    <div className="register-spotlight-top">
                        <span className="register-sparkle" aria-hidden="true">✦</span>
                        <span>THE GOOD FINDS CLUB</span>
                    </div>

                    <div className="register-spotlight-copy">
                        <p className="register-kicker">Good to have you back</p>
                        <h1>Your next<br />good find awaits.</h1>
                        <p className="register-spotlight-description">
                            Sign in to pick up where you left off and see what’s new at Shpoee.
                        </p>
                    </div>

                    <div className="register-showcase" aria-hidden="true">
                        <span className="showcase-orbit showcase-orbit-one" />
                        <span className="showcase-orbit showcase-orbit-two" />
                        <div className="showcase-product showcase-product-back">✿</div>
                        <div className="showcase-product showcase-product-front">✦</div>
                        <div className="showcase-note">
                            <span className="showcase-note-star">★</span>
                            <span><strong>Good things</strong><br />are on their way</span>
                        </div>
                    </div>

                    <p className="register-spotlight-footer">Thoughtful finds, always a click away.</p>
                </aside>

                <div className="register-form-panel">
                    <div className="register-form-heading">
                        <span className="register-form-icon" aria-hidden="true">↗</span>
                        <p className="register-kicker">WELCOME BACK</p>
                        <h2>Sign in to Shpoee</h2>
                        <p>Enter your details to access your account.</p>
                    </div>

                    {message && (
                        <p className="register-success-message" role="status">
                            <span className="register-success-icon" aria-hidden="true">✓</span>
                            <span>{message}</span>
                        </p>
                    )}
                    {error && <p className="register-error" role="alert">{error}</p>}

                    <form className="register-form" onSubmit={loginSubmit}>
                        <label htmlFor="login-email">Email address</label>
                        <input
                            id="login-email"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <label htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button type="submit">Sign in <span aria-hidden="true">→</span></button>
                    </form>

                    <p className="register-reassurance login-register-link">
                        New to Shpoee? <Link to="/register">Create an account</Link>
                    </p>
                </div>
            </section>
        </main>
    )
}