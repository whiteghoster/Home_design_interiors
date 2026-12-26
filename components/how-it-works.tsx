const STEPS = [
  {
    id: 'meet',
    title: 'Meet Us',
    image: '/images/home/how-1.svg',
    width: 142,
    height: 137,
    text: "Let us know more about each other. We can meet over a cup of coffee or even online too. We'd like to know what you're looking for.",
  },
  {
    id: 'scope',
    title: 'Scope of Work',
    image: '/images/home/how-2.svg',
    width: 159,
    height: 136,
    text: 'Now when you have made up your mind, it is the time to finalise the scope of work and talk about the essentials – materials and finishes, etc.',
  },
  {
    id: 'deal',
    title: 'Seal the Deal',
    image: '/images/home/how-3.svg',
    width: 142,
    height: 136,
    text: 'Once finalised, you can seal the deal by paying a signing amount of 10%. Pay 50% of the order value to kickstart the process and the balance before handover.',
  },
  {
    id: 'execution',
    title: 'Execution',
    image: '/images/home/how-4.svg',
    width: 147,
    height: 136,
    text: 'While we immediately begin work on your different orders, our quality control team keeps a strict check. We also keep you updated about the execution process.',
  },
  {
    id: 'approval',
    title: 'Stamp of Approval',
    image: '/images/home/how-5.svg',
    width: 149,
    height: 136,
    text: 'Congratulations! We are done. You can now move into your dream home.',
  },
]

export function HowItWorks() {
  return (
    <section className="how-section" aria-labelledby="how-title">
      <div className="main-container">
        <div className="how-head">
          <h2 id="how-title">The Way We Work</h2>
          <p>Five steps is all it takes to elevate your style of living</p>
        </div>

        <ol className="how-grid">
          {STEPS.map((step) => (
            <li key={step.id} className="how-card">
              <img src={step.image} alt="" width={step.width} height={step.height} aria-hidden="true" loading="lazy" decoding="async" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
