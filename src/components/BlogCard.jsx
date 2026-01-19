import './BlogCard.css';

function BlogCard({ post }) {
    const { title, excerpt, category, date, readTime, image, author } = post;
    const isPizza = category.toLowerCase() === 'pizza';

    return (
        <article className={`blog-card glass-card ${isPizza ? 'blog-card--pizza' : 'blog-card--hotdog'}`}>
            <div className="blog-card__image">
                <div className="blog-card__image-placeholder">
                    <span>{isPizza ? '🍕' : '🌭'}</span>
                </div>
                <span className={`tag ${isPizza ? 'tag-pizza' : 'tag-hotdog'}`}>
                    {category}
                </span>
            </div>

            <div className="blog-card__content">
                <div className="blog-card__meta">
                    <span className="blog-card__date">{date}</span>
                    <span className="blog-card__divider">•</span>
                    <span className="blog-card__read-time">{readTime} min read</span>
                </div>

                <h3 className="blog-card__title">{title}</h3>
                <p className="blog-card__excerpt">{excerpt}</p>

                <div className="blog-card__footer">
                    <div className="blog-card__author">
                        <div className="blog-card__author-avatar">
                            {author.charAt(0)}
                        </div>
                        <span className="blog-card__author-name">{author}</span>
                    </div>
                    <button className={`blog-card__read-btn ${isPizza ? 'text-pizza' : 'text-hotdog'}`}>
                        Read More →
                    </button>
                </div>
            </div>
        </article>
    );
}

export default BlogCard;
