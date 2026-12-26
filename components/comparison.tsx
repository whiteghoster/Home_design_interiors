const LABELS = ['Solutions', 'Dedicated Team', 'Vr Experience', 'Quality Assurance', 'Price', 'Hidden Charges', 'Support']

const OURS = [
  {
    title: 'All Under One Roof',
    text: 'A one-stop destination to resolve all your queries',
  },
  {
    title: 'Dedicated Team of Designers',
    text: 'Experts who chalk out innovative solutions',
  },
  {
    title: '3D Visual Walkthroughs',
    text: 'Home Interior Designs in tandem with interactive 3D Visual Walkthroughs',
  },
  {
    title: 'Periodic Inspections',
    text: 'Well-timed quality reviews at various stages of the project',
  },
  {
    title: 'No False Claims',
    text: 'Lowest price guaranteed!',
  },
  {
    title: 'You Get What You See',
    text: 'No Hidden Charges',
  },
  {
    title: 'We’re Right by Your Side',
    text: 'Dedicated After Sales Support',
  },
]

const THEIRS = [
  {
    title: 'Multiple Contractors & Market Trips',
    text: 'Coordination with several intermediaries',
  },
  {
    title: 'In-efficient Support',
    text: 'No team to provide feasible results',
  },
  {
    title: 'No VR Walkthroughs',
    text: 'Absence of Advanced Technology support',
  },
  {
    title: 'No Periodic Quality Checks',
    text: 'Usage of low-grade material to save cost',
  },
  {
    title: 'Over promising & Under Delivery',
    text: 'No price match guarantee',
  },
  {
    title: 'Overhead Charges',
    text: 'Unidentified costs lead to higher prices',
  },
  {
    title: 'No After-Sales Support',
    text: 'Customer service ends after the completion of the project',
  },
]

export function Comparison() {
  return (
    <section className="compare-section" aria-labelledby="compare-title">
      <div className="main-container">
        <div className="compare-head">
          <h2 id="compare-title">What Sets Us Apart?</h2>
          <p>Sublime Designs. Prompt Services. Best Results</p>
        </div>

        <div className="compare-table">
          <div className="compare-labels">
            <div aria-hidden="true" />
            {LABELS.map((label) => (
              <div key={label}>{label}</div>
            ))}
          </div>

          <div className="compare-ours">
            <h3>Livora Interiors Experience</h3>
            {OURS.map((item) => (
              <div key={item.title} className="compare-ours__row">
                <p className="compare-ours__title">{item.title}</p>
                <p className="compare-ours__text">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="compare-theirs">
            <h3>Typical Experience</h3>
            {THEIRS.map((item) => (
              <div key={item.title} className="compare-theirs__row">
                <p className="compare-theirs__title">{item.title}</p>
                <p className="compare-theirs__text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
