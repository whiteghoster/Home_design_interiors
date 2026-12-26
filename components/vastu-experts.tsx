import { VASTU_VIDEOS } from '@/lib/vastu-videos-data'

const VASTU_URL = '#'

export function VastuExperts() {
  return (
    <section className="experts-section" aria-labelledby="experts-title">
      <div className="main-container">
        <div className="experts-head">
          <h2 id="experts-title">Vastu Insights by Our Experts</h2>
          <p>Watch our designers decode the balance between design, energy, and harmony for your home.</p>
        </div>

        <ul className="experts-list">
          {VASTU_VIDEOS.map((video) => (
            <li key={video.id} className="experts-item">
              <a
                className="experts-card"
                href={video.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch on YouTube: ${video.title}`}
              >
                <span className="experts-card__thumb">
                  <img src={video.image} alt="" width={480} height={360} loading="lazy" decoding="async" />
                  <span className="experts-card__play" aria-hidden="true">
                    <img src="/images/home/youtube-icon.svg" alt="" width={57} height={40} />
                  </span>
                </span>
                <span className="experts-card__title">{video.title}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="experts-action">
          <a className="experts-cta" href={VASTU_URL} target="_blank" rel="noopener noreferrer">
            Check Vastu
          </a>
        </div>
      </div>
    </section>
  )
}
