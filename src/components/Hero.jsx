import './Hero.css';

function Hero() {
    return (
        <section className="hero">
            <div className="hero__bg">
                <div className="hero__glow hero__glow--pizza"></div>
                <div className="hero__glow hero__glow--hotdog"></div>
            </div>

            <div className="hero__emojis">
                <span className="hero__emoji hero__emoji--1">🍕</span>
                <span className="hero__emoji hero__emoji--2">🌭</span>
                <span className="hero__emoji hero__emoji--3">🍕</span>
                <span className="hero__emoji hero__emoji--4">🌭</span>
                <span className="hero__emoji hero__emoji--5">🧀</span>
                <span className="hero__emoji hero__emoji--6">🌶️</span>
            </div>

            <div className="container hero__content">
                <div className="hero__badge">
                    <span>🔥</span> The Ultimate Food Debate
                </div>

                <h1 className="hero__title">
                    <span className="text-pizza">Pizza</span>
                    <span className="hero__vs">VS</span>
                    <span className="text-hotdog">Hotdogs</span>
                </h1>

                <p className="hero__subtitle">
                    The internet's most passionate food blog. We explore, compare, and celebrate
                    two of the world's most beloved foods. Pick your side and join the debate!
                </p>

                <div className="hero__cta">
                    <button className="btn btn-pizza">
                        <span>🍕</span> Team Pizza
                    </button>
                    <button className="btn btn-hotdog">
                        <span>🌭</span> Team Hotdog
                    </button>
                </div>

                <div className="hero__stats">
                    <div className="hero__stat">
                        <span className="hero__stat-number">247</span>
                        <span className="hero__stat-label">Articles</span>
                    </div>
                    <div className="hero__stat-divider"></div>
                    <div className="hero__stat">
                        <span className="hero__stat-number">52K</span>
                        <span className="hero__stat-label">Readers</span>
                    </div>
                    <div className="hero__stat-divider"></div>
                    <div className="hero__stat">
                        <span className="hero__stat-number">∞</span>
                        <span className="hero__stat-label">Debates</span>
                    </div>
                </div>
            </div>

            <div className="hero__scroll">
                <span>Scroll to explore</span>
                <div className="hero__scroll-line"></div>
            </div>
        </section>
    );
}

export default Hero;
