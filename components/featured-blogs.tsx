import { FEATURED_BLOGS } from '@/lib/featured-blogs-data'

export function FeaturedBlogs() {
  const { left, center, right } = FEATURED_BLOGS

  return (
    <section className="blogs-section" aria-labelledby="blogs-title">
      <div className="main-container">
        <h2 id="blogs-title" className="blogs-heading">
          Featured Blogs
        </h2>
        <p className="blogs-subheading">
          Your personal aesthetic coupled with our visual inspiration is a mood board made in heaven!
        </p>

        <div className="blogs-grid">
          <article className="blog-left">
            <a className="blog-left__link" href={left.titleHref} target="_blank" rel="noopener noreferrer">
              <div className="blog-left__media">
                <img src={left.image} alt="" width={768} height={512} loading="lazy" decoding="async" />
              </div>
              <div className="blog-left__body">
                <span className="blog-tag">{left.category}</span>
                <h3>{left.title}</h3>
                <p>{left.desc}</p>
              </div>
            </a>
          </article>

          <div className="blog-center">
            {center.map((blog, index) => (
              <a
                key={blog.titleHref}
                className={`blog-center-card${index === 0 ? ' blog-center-card--wide' : ''}`}
                href={blog.titleHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={blog.image} alt="" loading="lazy" decoding="async" />
                <span className="blog-center-card__shade" aria-hidden="true" />
                <span className="blog-center-card__copy">
                  <span className="blog-tag blog-tag--overlay">{blog.category}</span>
                  <span className="blog-center-card__title">{blog.title}</span>
                </span>
              </a>
            ))}
          </div>

          <ul className="blog-list">
            {right.map((blog) => (
              <li key={blog.titleHref} className="blog-list__item">
                <a className="blog-small" href={blog.titleHref} target="_blank" rel="noopener noreferrer">
                  <span className="blog-small__thumb">
                    <img src={blog.image} alt="" width={128} height={128} loading="lazy" decoding="async" />
                  </span>
                  <span className="blog-small__copy">
                    <span className="blog-tag blog-tag--small">{blog.category}</span>
                    <span className="blog-small__title">{blog.title}</span>
                    <span className="blog-small__date">{blog.date}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
