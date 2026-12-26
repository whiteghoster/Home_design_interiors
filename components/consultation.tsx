const DESIGNERS_URL = '/in/interior-designers'

export function Consultation() {
  return (
    <section className="consult-section" aria-labelledby="consult-title">
      <div className="main-container">
        <div className="consult-panel">
          <div className="consult-left">
            <img
              src="/images/home/consult-illustration.svg"
              alt="Illustration of a designer on a video consultation with a client"
              width={500}
              height={340}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="consult-right">
            <h2 id="consult-title" className="consult-title">
              <span>Free</span> 1 To 1 Video
              <br />
              Consultation With Top
              <br />
              Designers
            </h2>

            <p className="consult-copy">
              Speak one-on-one with certified designers and start planning your dream home today.
            </p>

            <p className="consult-steps">
              <img src="/images/home/hourglass.webp" alt="" width={26} height={26} aria-hidden="true" loading="lazy" />
              <span>15+ Booked in Last 03 Days</span>
            </p>

            <div className="consult-action">
              <a className="consult-btn" href={DESIGNERS_URL} target="_blank" rel="noopener noreferrer">
                Explore Top Designers
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
