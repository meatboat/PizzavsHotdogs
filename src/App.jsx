import Header from './components/Header';
import Hero from './components/Hero';
import BlogCard from './components/BlogCard';
import Footer from './components/Footer';
import { blogPosts, featuredPost } from './data/blogData';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Hero />

        {/* Featured Post Section */}
        <section className="featured-section" id="latest">
          <div className="container">
            <div className="section-header">
              <h2>
                <span className="section-icon">🔥</span>
                Featured Story
              </h2>
            </div>

            <article className="featured-card glass-card">
              <div className="featured-card__image">
                <span className="featured-emoji">🍕🌭</span>
              </div>
              <div className="featured-card__content">
                <span className="tag tag-pizza">Featured</span>
                <h3>{featuredPost.title}</h3>
                <p>{featuredPost.excerpt}</p>
                <div className="featured-card__meta">
                  <span>{featuredPost.date}</span>
                  <span>•</span>
                  <span>{featuredPost.readTime} min read</span>
                </div>
                <button className="btn btn-pizza">Read the Full Story</button>
              </div>
            </article>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="posts-section" id="pizza">
          <div className="container">
            <div className="section-header">
              <h2>
                <span className="section-icon">📝</span>
                Latest Posts
              </h2>
              <div className="section-filters">
                <button className="filter-btn filter-btn--active">All</button>
                <button className="filter-btn filter-btn--pizza">🍕 Pizza</button>
                <button className="filter-btn filter-btn--hotdog">🌭 Hotdog</button>
              </div>
            </div>

            <div className="posts-grid">
              {blogPosts.map((post, index) => (
                <div
                  key={post.id}
                  className="post-item"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <BlogCard post={post} />
                </div>
              ))}
            </div>

            <div className="load-more">
              <button className="btn btn-outline">Load More Posts</button>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-card glass-card">
              <div className="cta-content">
                <h2>Pick Your Side!</h2>
                <p>Join the most passionate food community on the internet. Get exclusive content, participate in debates, and help settle the score.</p>
                <div className="cta-buttons">
                  <button className="btn btn-pizza">
                    <span>🍕</span> I'm Team Pizza
                  </button>
                  <button className="btn btn-hotdog">
                    <span>🌭</span> I'm Team Hotdog
                  </button>
                </div>
              </div>
              <div className="cta-score">
                <div className="score-bar">
                  <div className="score-pizza" style={{ width: '52%' }}>
                    <span>52%</span>
                  </div>
                  <div className="score-hotdog" style={{ width: '48%' }}>
                    <span>48%</span>
                  </div>
                </div>
                <div className="score-labels">
                  <span>🍕 Pizza Lovers</span>
                  <span>Hotdog Fans 🌭</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
