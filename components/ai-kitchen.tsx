const AI_DESIGN_URL = '/ai-interior-design'

export function AiKitchen() {
  return (
    <section className="ai-kitchen-section" aria-labelledby="ai-kitchen-title">
      <div className="main-container">
        <div className="ai-kitchen__banner">
          <div className="ai-kitchen__content">
            <h2 id="ai-kitchen-title" className="ai-kitchen__title">
              Design Your Kitchen
              <br />
              With <span className="ai-kitchen__ai">AI</span>
            </h2>
            <p className="ai-kitchen__copy">
              Transform your space instantly with our <strong>AI-Powered</strong> kitchen designer.
              <br />
              See your dream kitchen come to life in seconds!
            </p>
            <a className="ai-kitchen__cta" href={AI_DESIGN_URL} target="_blank" rel="noopener noreferrer">
              Try AI Kitchen Designer
            </a>
            <span className="ai-kitchen__note">Free to try • No credit card required</span>
          </div>
        </div>
      </div>
    </section>
  )
}
