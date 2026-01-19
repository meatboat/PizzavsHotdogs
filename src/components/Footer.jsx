import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer__glow"></div>

            <div className="container">
                <div className="footer__top">
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <span>🍕</span>
                            <span className="footer__logo-vs">vs</span>
                            <span>🌭</span>
                        </div>
                        <p className="footer__tagline">
                            The ultimate food debate blog. Join thousands of passionate food lovers.
                        </p>
                    </div>

                    <div className="footer__newsletter">
                        <h4>Join the Debate</h4>
                        <p>Get weekly updates on the hottest food arguments</p>
                        <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="footer__input"
                            />
                            <button type="submit" className="btn btn-pizza">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div className="footer__links">
                    <div className="footer__column">
                        <h5>Categories</h5>
                        <ul>
                            <li><a href="#" className="text-pizza">🍕 Pizza Posts</a></li>
                            <li><a href="#" className="text-hotdog">🌭 Hotdog Posts</a></li>
                            <li><a href="#">Comparisons</a></li>
                            <li><a href="#">Recipes</a></li>
                        </ul>
                    </div>

                    <div className="footer__column">
                        <h5>Community</h5>
                        <ul>
                            <li><a href="#">Discord</a></li>
                            <li><a href="#">Reddit</a></li>
                            <li><a href="#">Twitter</a></li>
                            <li><a href="#">Newsletter</a></li>
                        </ul>
                    </div>

                    <div className="footer__column">
                        <h5>About</h5>
                        <ul>
                            <li><a href="#">Our Story</a></li>
                            <li><a href="#">Team</a></li>
                            <li><a href="#">Contact</a></li>
                            <li><a href="#">Advertise</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>&copy; 2026 Pizza vs Hotdogs. Made with 🍕 and 🌭</p>
                    <div className="footer__social">
                        <a href="#" aria-label="Twitter">𝕏</a>
                        <a href="#" aria-label="Instagram">📷</a>
                        <a href="#" aria-label="YouTube">▶️</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
