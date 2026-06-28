import { posts } from '../data/posts.js';
import './Blog.css'

function Blog() {
    return (
        <div className="blog-page">
            <header className="blog-hero">
                <h1>Especialidad de la casa</h1>
                <p>Reseña de nuestros productos favoritos, contadas por quienes los probaron </p>
            </header>

            <div className="blog-grid">
                {posts.map((post) => (
                    <div key={post.slug} className="post-card">
                        <img src={post.image} alt={post.title} className="post-card__image" />
                        <div className="post-card__body">
                            <span className="post-category">{post.category}</span>
                            <h2>{post.title}</h2>
                            <p>{post.excerpt}</p>
                            <span className="post-meta">{post.date}</span>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    )
}
export default Blog