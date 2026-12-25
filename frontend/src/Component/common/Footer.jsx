import './Footer.css'

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <section className="footer-about" id="about">
                    <a className="footer-brand" href="#home">
                        Shpoee<span>.</span>
                    </a>
                    <h2>Shopping made a little more delightful.</h2>
                    <p>
                        Shpoee brings carefully selected products together in one simple
                        place. Browse, compare, and find something you will love.
                    </p>
                </section>

                <section className="footer-services" id="services">
                    <h3>Explore</h3>
                    <a href="#home">Home</a>
                    <a href="#products">Products</a>
                    <a href="#login">Log in</a>
                </section>

                <section className="footer-contact" id="Contact-Us">
                    <h3>Contact us</h3>
                    <p className="footer-contact-name">Pawa Arjun Alam</p>
                    <a href="mailto:alampawan30@gmail.com">alampawan30@gmail.com</a>
                    <a href="tel:9321822319">9321822319</a>
                </section>
            </div>

            <div className="footer-bottom">
                <span>© Shpoee. All rights reserved.</span>
                <a href="#home">Back to top ↑</a>
            </div>
        </footer>
    )
}
