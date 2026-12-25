import './Services.css'

const services = [
    {
        icon: 'D',
        title: 'Fast delivery',
        text: 'Reliable doorstep delivery with live order updates from dispatch to arrival.',
        items: ['Standard delivery', 'Express delivery', 'Free delivery over a minimum order'],
    },
    {
        icon: 'R',
        title: 'Easy replacement',
        text: 'Not the right fit or received a damaged item? Start a simple replacement request.',
        items: ['Damage or defect support', 'Size and variant replacement', 'Pickup after approval'],
    },
    {
        icon: '₹',
        title: 'Quick refund',
        text: 'Clear refund options for eligible cancelled or returned orders, with visible tracking.',
        items: ['Original payment refund', 'Wallet or store credit', 'Refund status updates'],
    },
]

const steps = [
    ['1', 'Choose a service', 'Open your order and select delivery, replacement or refund support.'],
    ['2', 'Share the details', 'Tell us what happened and add any helpful photos or order information.'],
    ['3', 'Get a quick update', 'Track your request while our support team handles the next step.'],
]

export default function Services() {
    return (
        <main className="services-page">
            <section className="services-hero">
                <div className="services-hero-copy">
                    <p className="services-eyebrow"><span /> Customer care</p>
                    <h1>We are here after <em>checkout too.</em></h1>
                    <p>
                        From shipping choices to replacements and refunds, every request
                        should be clear, quick and easy to track.
                    </p>
                    <div className="services-hero-actions">
                        <a className="services-primary-button" href="#service-options">
                            Explore services <span aria-hidden="true">↓</span>
                        </a>
                        <a className="services-text-button" href="mailto:alampawan30@gmail.com">
                            Contact support <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>

                <div className="services-hero-art" aria-label="Customer service support illustration">
                    <div className="services-art-ring" />
                    <div className="services-support-card">
                        <div className="services-support-top">
                            <span className="services-support-avatar">S</span>
                            <span>
                                <strong>Shpoee support</strong>
                                <small><i /> Here to help</small>
                            </span>
                        </div>
                        <div className="services-chat-bubble">
                            Hello! How can we make your order better?
                        </div>
                        <div className="services-chat-status">Replying in a few minutes</div>
                    </div>
                    <div className="services-art-badge services-art-badge-one">
                        <span>✓</span>
                        <div><strong>Safe returns</strong><small>Simple process</small></div>
                    </div>
                    <div className="services-art-badge services-art-badge-two">
                        <span>★</span>
                        <div><strong>Trusted care</strong><small>Every order</small></div>
                    </div>
                </div>
            </section>

            <section className="services-options" id="service-options">
                <div className="services-section-heading">
                    <div>
                        <p>Support made simple</p>
                        <h2>Everything you need,<br />one place.</h2>
                    </div>
                    <span>Pick the help you need and we will guide you through the rest.</span>
                </div>

                <div className="services-grid">
                    {services.map((service) => (
                        <article className="services-card" key={service.title}>
                            <div className="services-card-icon" aria-hidden="true">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.text}</p>
                            <ul>
                                {service.items.map((item) => (
                                    <li key={item}><span>✓</span>{item}</li>
                                ))}
                            </ul>
                            <a href="mailto:alampawan30@gmail.com">Learn more <span aria-hidden="true">→</span></a>
                        </article>
                    ))}
                </div>
            </section>

            <section className="services-process">
                <div className="services-process-heading">
                    <p>How it works</p>
                    <h2>A clear process,<br />from start to finish.</h2>
                </div>
                <div className="services-steps">
                    {steps.map(([number, title, text]) => (
                        <article key={number}>
                            <span>{number}</span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="services-promise">
                <div className="services-promise-copy">
                    <p>Our promise</p>
                    <h2>Helpful support.<br />No confusing steps.</h2>
                </div>
                <div className="services-promise-grid">
                    <article><strong>Transparent</strong><span>Know every status and next step.</span></article>
                    <article><strong>Protected</strong><span>Requests are reviewed securely.</span></article>
                    <article><strong>Responsive</strong><span>Friendly help when you need it.</span></article>
                </div>
            </section>

            <section className="services-cta">
                <div>
                    <p>Need help with an order?</p>
                    <h2>We will help you find the right solution.</h2>
                </div>
                <a className="services-cta-button" >
                    Contact our team <span aria-hidden="true">→</span>
                </a>
            </section>
        </main>
    )
}
