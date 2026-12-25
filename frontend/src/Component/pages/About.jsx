import { Link } from 'react-router-dom'
import './About.css'

const values = [
    {
        number: '01',
        title: 'Chosen with care',
        text: 'Every product earns its place through quality, usefulness and thoughtful design.',
    },
    {
        number: '02',
        title: 'Simple by nature',
        text: 'We make finding, choosing and ordering feel effortless from the very first click.',
    },
    {
        number: '03',
        title: 'People always first',
        text: 'Real support, honest recommendations and a better experience guide every decision.',
    },
]

export default function About() {
    return (
        <main className="about-page">
            <section className="about-hero">
                <div className="about-hero-copy">
                    <p className="about-eyebrow"><span /> Our story</p>
                    <h1>Making everyday shopping feel <em>extraordinary.</em></h1>
                    <p className="about-intro">
                        Shpoee began with a simple idea: finding something wonderful
                        should be the easy part. We bring useful, beautiful and memorable
                        products together in one thoughtfully curated place.
                    </p>
                    <div className="about-hero-actions">
                        <Link className="about-primary-button" to="/">
                            Explore the shop <span aria-hidden="true">↗</span>
                        </Link>
                        <a className="about-text-button" href="#our-story">
                            Discover our story <span aria-hidden="true">↓</span>
                        </a>
                    </div>
                </div>

                <div className="about-hero-visual" aria-label="A collection of curated products">
                    <div className="about-visual-glow" />
                    <div className="about-visual-card about-visual-card-main">
                        <span className="about-card-label">The Shpoee edit</span>
                        <div className="about-bag" aria-hidden="true">
                            <span className="about-bag-handle" />
                            <span className="about-bag-body">
                                <span>S</span>
                            </span>
                        </div>
                    </div>
                    <div className="about-visual-card about-visual-card-small">
                        <span className="about-card-spark" aria-hidden="true">✦</span>
                        <strong>Quality</strong>
                        <span>in every detail</span>
                    </div>
                    <div className="about-visual-pill">
                        <span aria-hidden="true">★</span>
                        <div>
                            <strong>Happy finds</strong>
                            <small>Thousands of smiles</small>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-stats" aria-label="Shpoee in numbers">
                <article>
                    <strong>12K+</strong>
                    <span>Happy customers</span>
                </article>
                <article>
                    <strong>350+</strong>
                    <span>Curated products</span>
                </article>
                <article>
                    <strong>98%</strong>
                    <span>Positive experiences</span>
                </article>
                <article>
                    <strong>24/7</strong>
                    <span>Friendly support</span>
                </article>
            </section>

            <section className="about-story" id="our-story">
                <div className="about-story-heading">
                    <p className="about-section-kicker">What we believe</p>
                    <h2>Shopping should feel personal.</h2>
                </div>
                <div className="about-story-copy">
                    <p>
                        Not overwhelming. Not complicated. Just a warm, trustworthy
                        experience that helps you find exactly what you need—and discover
                        things you did not know you were looking for.
                    </p>
                    <p>
                        From the first selection to the final delivery, we obsess over the
                        little details so you can enjoy the things that matter.
                    </p>
                </div>
            </section>

            <section className="about-values">
                <div className="about-values-heading">
                    <p className="about-section-kicker">The Shpoee way</p>
                    <h2>Small details.<br />A big difference.</h2>
                </div>
                <div className="about-values-grid">
                    {values.map((value) => (
                        <article className="about-value-card" key={value.number}>
                            <span className="about-value-number">{value.number}</span>
                            <h3>{value.title}</h3>
                            <p>{value.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="about-cta">
                <div>
                    <p className="about-section-kicker">Your next favorite is waiting</p>
                    <h2>Let curiosity lead the way.</h2>
                </div>
                <Link className="about-cta-button" to="/">
                    Start exploring <span aria-hidden="true">→</span>
                </Link>
            </section>
        </main>
    )
}