const TOUR_BASE = '/in/360-degree-view-delivered-projects'

const CITIES = [
  {
    name: 'Bangalore',
    image: '/images/home/tour-bangalore.png',
    href: `${TOUR_BASE}/bangalore`,
  },
  {
    name: 'Noida',
    image: '/images/home/tour-noida.jpeg',
    href: `${TOUR_BASE}/noida`,
  },
  {
    name: 'Gurgaon',
    image: '/images/home/tour-gurgaon.jpeg',
    href: `${TOUR_BASE}/gurgaon`,
  },
  {
    name: 'Mumbai',
    image: '/images/home/tour-mumbai.png',
    href: `${TOUR_BASE}/mumbai`,
  },
]

function TourIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M20 12a8 8 0 1 1-2.35-5.65" />
      <path d="M20 3.5v4.2h-4.2" />
      <circle cx="12" cy="10.2" r="2.1" />
      <path d="M7.8 17.2c.7-2 2.2-3.1 4.2-3.1s3.5 1.1 4.2 3.1" />
    </svg>
  )
}

export function VirtualTour() {
  return (
    <section className="tour-section" aria-labelledby="tour-title">
      <img
        className="tour-section__bg"
        src="/images/home/virtual-tour-bg.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />

      <div className="main-container">
        <div className="tour-head">
          <h2 id="tour-title">A 360-Degree Tour Of Our Executed Projects</h2>
          <p>Like our designs? Explore them from a different perspective!</p>
        </div>

        <div className="tour-main">
          <div className="tour-feature">
            <img
              className="tour-feature__img"
              src="/images/home/tour-main.webp"
              alt="Panoramic view of a completed living room project"
              width={1264}
              height={672}
              loading="lazy"
              decoding="async"
            />
            <div className="tour-feature__overlay">
              <p>A Virtual Tour of Projects Done in The Past</p>
              <span>Experience it today</span>
            </div>
          </div>

          <ul className="tour-grid">
            {CITIES.map((city) => (
              <li key={city.name}>
                <a
                  className="tour-tile"
                  href={city.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Explore the 360-degree virtual tour of our delivered projects in ${city.name}`}
                >
                  <img src={city.image} alt="" width={640} height={320} loading="lazy" decoding="async" />
                  <span className="tour-tile__icon" aria-hidden="true">
                    <TourIcon />
                  </span>
                  <span className="tour-tile__city">{city.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
