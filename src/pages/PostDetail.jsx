import { useParams, Link } from 'react-router-dom';
import { posts } from '../data/posts.js';
import './PostDetail.css'

function PostDetail() {
    const { slug } = useParams()
    const post = post.find((p) => p.slug === slug)

    if (!post) {
        return (
            <div className="post-detail">
                <div className="post-detail__notfound">
                  <h2>No encontramos esa reseña</h2>
                  <Link to="/blog">Volver al blog</Link>
                </div>
            </div>
        )
    }

    return (
        <article className="post-detail">
           <div className="post-detail__container">
              <Link to="/blog" className="post-detail__back">Volver al blog</Link>
              <span className="post-category">{post.category}</span>
              <h1>{post.title}</h1>
              <span className="post-meta">{post.date}</span>

              <imag src={post.image} alt={post.title} className="post-detail__image"/>

              <div className="post-detail__body">
                 {post.content.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                 ))}
               </div>
            </div>
        </article>
    )
}
export default PostDetail