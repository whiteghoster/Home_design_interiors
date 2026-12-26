const STEPS = [
  {
    id: 'designed',
    number: '1',
    title: (
      <>
        Designed
        <br />
        Around You
      </>
    ),
    copy: 'From completed homes to modular kitchens, and storage to decor, our top interior designers create spaces that match your vision.',
    icon: <DesignedIcon />,
  },
  {
    id: 'executed',
    number: '2',
    title: (
      <>
        Executed With
        <br />
        Precision
      </>
    ),
    copy: 'We follow a meticulous planning approach with detail-driven designs for interiors of your homes.',
    icon: <ExecutedIcon />,
  },
  {
    id: 'managed',
    number: '3',
    title: (
      <>
        Managed Till
        <br />
        You Move In
      </>
    ),
    copy: 'Our top interior designers spearhead quality assurance by extending support after the execution of home projects.',
    icon: <ManagedIcon />,
  },
]

function DesignedIcon() {
  return (
    <svg viewBox="0 0 52 52" fill="none" aria-hidden="true" focusable="false">
      <rect x="8" y="17" width="23" height="24" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M8 26h23M17 26v15M24 31h-4M24 37h-4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 23 43 12l3.5 3.5L35.5 26.5 31 28l1-5Z"
        fill="var(--primary)"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="m43 12 2-2" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

function ExecutedIcon() {
  return (
    <svg viewBox="0 0 52 52" fill="none" aria-hidden="true" focusable="false">
      <rect x="7" y="23" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M13 23v-5h12v5M19 18v23M7 32h24M12 36h3M22 36h3"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M38 12v29M32 14h12l-2.5 7h-7L32 14Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M32 14h12l-2.5 7h-7L32 14Z" fill="var(--primary)" />
      <path d="M33 41h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function ManagedIcon() {
  return (
    <svg viewBox="0 0 52 52" fill="none" aria-hidden="true" focusable="false">
      <circle cx="16" cy="18" r="5" stroke="var(--primary)" strokeWidth="2.2" />
      <path
        d="M16 9.5v3M16 23.5v3M7.5 18h3M21.5 18h3M10 12l2.1 2.1M19.9 21.9 22 24M22 12l-2.1 2.1M12.1 21.9 10 24"
        stroke="var(--primary)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M30 9v22M38 7v24M46 11v20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M27 16h6M35 23h6M43 18h6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M7 36c4.5-2.6 8.5-1.8 12.5.4l8 4c2.4 1.2 1.8 4.6-1.4 4.6H19"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7 32v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function TurnkeyServices() {
  return (
    <section className="turnkey-section" aria-labelledby="turnkey-heading">
      <div className="main-container">
        <div className="turnkey-panel">
          <svg className="turnkey-panel__arc" viewBox="0 0 260 150" fill="none" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="turnkey-arc-gradient" x1="30" y1="20" x2="220" y2="150" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#fad7d0" />
                <stop offset="0.55" stopColor="#f6a99c" />
                <stop offset="1" stopColor="#f27869" />
              </linearGradient>
            </defs>
            <path
              d="M171.4 17.6A150 150 0 0 1 251 150H198A97 97 0 0 0 146.5 64.4Z"
              fill="url(#turnkey-arc-gradient)"
            />
          </svg>

          <div className="turnkey-intro">
            <h2 id="turnkey-heading">Complete Turnkey Services</h2>
            <p>
              With an emphasis on details, extraordinary designs and exceptional customer service, we bring your
              dreams to life.
            </p>
          </div>

          <div className="turnkey-content">
            <ol className="turnkey-cards">
              {STEPS.map((step) => (
                <li key={step.id} className="turnkey-card">
                  <div className="turnkey-card__top">
                    <span className="turnkey-icon">
                      <span className="turnkey-icon__outline" aria-hidden="true" />
                      <span className="turnkey-icon__tile">{step.icon}</span>
                    </span>
                    <span className="turnkey-card__number" aria-hidden="true">
                      {step.number}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </li>
              ))}
            </ol>

            <p className="turnkey-tagline">One Team. One Contract. Zero Coordination Stress</p>
          </div>
        </div>
      </div>
    </section>
  )
}
