import { CLIENT_STORIES } from '@/lib/client-stories-data'

const DESIGNERS_URL = '/in/interior-designers'

export function ClientStories() {
  return (
    <section className="stories-section" aria-labelledby="stories-title">
      <div className="main-container">
        <div className="stories-head">
          <h2 id="stories-title">Real Stories, Bona Fide Impact</h2>
          <p>We deliver what we promise. Here&apos;s what our clients have to say...</p>
        </div>

        <ul className="stories-grid">
          {CLIENT_STORIES.map((story) => (
            <li key={story.id} className="stories-item">
              <a
                className="story-card"
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch client story: ${story.text}`}
              >
                <span className="story-card__thumb">
                  <img src={story.image} alt="" width={480} height={360} loading="lazy" decoding="async" />
                  <span className="story-card__play" aria-hidden="true">
                    <img src="/images/home/youtube-icon.svg" alt="" width={57} height={40} />
                  </span>
                </span>
                <span className="story-card__body">
                  <span className="story-card__text">{story.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="stories-action">
          <a className="stories-cta" href={DESIGNERS_URL} target="_blank" rel="noopener noreferrer">
            Book Free Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
