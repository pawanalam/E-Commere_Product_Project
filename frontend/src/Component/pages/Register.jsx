import React, { useState } from 'react'
import axios from 'axios'
import './Register.css'
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';


export default function Register() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();
    
// -------------------------------------------------------------------------------------------
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const registerSubmit = async (data) => {
        // e.preventDefault();

        try {

            const Response = await axios.post("http://localhost:5000/api/register",
                data
            )
            // data is not predefined. It is a property provided by Axios.
            setMessage(Response.data.message);

            setTimeout(() => {
                setMessage("")
                navigate("/login")
            }, 3000);

        } catch (error) {

            setError(error.response.data.message);

        }

    }

    return (
        <main className="register-page">
            <section className="register-card" aria-label="Create your account">
                <aside className="register-spotlight">
                    <div className="register-spotlight-top">
                        <span className="register-sparkle" aria-hidden="true">✦</span>
                        <span>THE GOOD FINDS CLUB</span>
                    </div>

                    <div className="register-spotlight-copy">
                        <p className="register-kicker">A little more you</p>
                        <h1>Find things<br />worth keeping.</h1>
                        <p className="register-spotlight-description">
                            Thoughtful finds, lovely details, and a shopping experience made just for you.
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

                    <p className="register-spotlight-footer">Your next favorite thing is closer than you think.</p>
                </aside>

                <div className="register-form-panel">
                    <div className="register-form-heading">
                        <span className="register-form-icon" aria-hidden="true">↗</span>
                        <p className="register-kicker">WELCOME TO SHPOEE</p>
                        <h2>Create your account</h2>
                        <p>Join us and make room for a few good things.</p>
                    </div>

                    {message && (
                        <p className="register-success-message" role="status">
                            <span className="register-success-icon" aria-hidden="true">✓</span>
                            <span>{message}</span>
                        </p>
                    )}
                    {error && <p className="register-error" role="alert">{error}</p>}

                    <form
                        className="register-form"
                        //   onSubmit={registerSubmit}
                        onSubmit={handleSubmit(registerSubmit)}
                    >

                        <label htmlFor="register-name">Your name</label>
                        <input
                            id="register-name"
                            type="text"
                            placeholder="e.g. Alex Morgan"
                            {...register("name", {
                                required: "Name is required",
                                minLength: {
                                    value: 3,
                                    message: "Name must contain at least 3 characters"
                                }
                            })}
                        />
                        {errors.name && (
                            <p className="register-error">
                                {errors.name.message}
                            </p>
                        )}

                        <label htmlFor="register-email">Email address</label>
                        <input
                            id="register-email"
                            type="email"
                            placeholder="you@example.com"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Please enter a valid email address"
                                }
                            })}
                        />
                        {errors.email && (
                            <p className="register-error">
                                {errors.email.message}
                            </p>
                        )}

                        <label htmlFor="register-password">Password</label>
                        <input
                            id="register-password"
                            type="password"
                            placeholder="Create a password"
                            autoComplete="new-password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 8,
                                    message: "Password must contain at least 8 characters"
                                },
                                maxLength: {
                                    value: 20,
                                    message: "Password cannot exceed 20 characters"
                                },
                                pattern: {
                                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
                                    message: "Password must contain uppercase, lowercase, number and special character"
                                }
                            })}
                        />
                        {errors.password && (
                            <p className="register-error">
                                {errors.password.message}
                            </p>
                        )}

                        <button type="submit">Create account <span aria-hidden="true">→</span></button>
                    </form>
                    <p className="register-reassurance">
                        New to Shpoee? <Link to="/login">All ready have account</Link>
                    </p>

                </div>
            </section>

        </main>
    )
}
