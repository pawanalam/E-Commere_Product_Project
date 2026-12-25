import { useState } from 'react'
import './Contact.css'

export default function Contact() {
    

    return (
        <main className="contact-page">
            <section className="contact-hero">
                <div className="contact-heading">
                    <p className="contact-eyebrow"><span /> Get in touch</p>
                    <h1>Let us start a <em>conversation.</em></h1>
                    <p>
                        Have a question, need support or want to say hello?
                        Send a message and we will get back to you.
                    </p>
                </div>

                <div className="contact-layout">
                    <aside className="contact-details">
                        <p className="contact-details-kicker">Contact information</p>
                        <h2>Pawan Alam</h2>

                        <a className="contact-email-card" href="mailto:alampawan30@gmail.com">
                            <span className="contact-detail-icon" aria-hidden="true">@</span>
                            <span>
                                <small>Email</small>
                                <strong>alampawan30@gmail.com</strong>
                            </span>
                            <span className="contact-arrow" aria-hidden="true">↗</span>
                        </a>

                        <div className="contact-person-card">
                            <span className="contact-person-avatar" aria-hidden="true">PA</span>
                            <span>
                                <strong>Pawan Alam</strong>
                                <small>Shpoee support</small>
                            </span>
                            <span className="contact-status"><i /> Available</span>
                        </div>
                    </aside>

                    <form className="contact-form" >
                        <div className="contact-field">
                            <label htmlFor="contact-name">Name</label>
                            <input
                                id="contact-name"
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-email">Email</label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                placeholder="Enter your email address"
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-message">Message</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                placeholder="Tell us how we can help..."
                                rows="6"
                                required
                            />
                        </div>

                        <button className="contact-submit" type="submit">
                            Send message <span aria-hidden="true">→</span>
                        </button>
                    </form>
                </div>
            </section>
        </main>
    )
}
