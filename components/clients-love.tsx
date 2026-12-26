const CITIES = ['Gurgaon', 'Bangalore', 'Mumbai', 'Pune', 'Chennai', 'Hyderabad', 'Noida']

function Star({ fill }: { fill: 'full' | 'half' }) {
  const d = 'M12 2.6l2.83 5.9 6.47.86-4.74 4.5 1.19 6.44L12 17.2l-5.75 3.1 1.19-6.44-4.74-4.5 6.47-.86L12 2.6Z'
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        {fill === 'half' && (
          <linearGradient id="client-star-half" x1="0" y1="0" x2="1" y2="0">
            <stop offset="50%" stopColor="#fbbc05" />
            <stop offset="50%" stopColor="#d8d8d8" />
          </linearGradient>
        )}
      </defs>
      <path d={d} fill={fill === 'half' ? 'url(#client-star-half)' : '#fbbc05'} />
    </svg>
  )
}

export function ClientsLove() {
  return (
    <section className="clients-section" aria-labelledby="clients-title">
      <div className="main-container">
        <div className="clients-head">
          <h2 id="clients-title">Our Clients Simply Love Our Work</h2>
          <p>Because building great customer relationships is the best business strategy.</p>
        </div>

        <div className="google-card">
          <div className="google-card__brand">
            <span className="google-word" aria-label="Google">
              <span style={{ color: '#4285F4' }}>G</span>
              <span style={{ color: '#EA4335' }}>o</span>
              <span style={{ color: '#FBBC05' }}>o</span>
              <span style={{ color: '#4285F4' }}>g</span>
              <span style={{ color: '#34A853' }}>l</span>
              <span style={{ color: '#EA4335' }}>e</span>
            </span>
            <span className="google-card__reviews">Reviews</span>
          </div>

          <span className="google-card__divider" aria-hidden="true" />

          <div className="google-card__rating">
            <span className="google-card__score">4.5</span>
            <div className="google-card__meta">
              <span className="google-card__stars" role="img" aria-label="Rated 4.5 out of 5 stars">
                <Star fill="full" />
                <Star fill="full" />
                <Star fill="full" />
                <Star fill="full" />
                <Star fill="half" />
              </span>
              <span className="google-card__based">Based on 1296 Reviews</span>
            </div>
          </div>
        </div>

        <ul className="clients-cities" aria-label="Client review cities">
          <li>
            <span className="clients-cities__active" aria-current="true">
              All
            </span>
          </li>
          {CITIES.map((city) => (
            <li key={city}>
              <span aria-hidden="true" className="clients-cities__sep">
                |
              </span>
              <span>{city}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
