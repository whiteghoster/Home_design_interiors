'use client'

import { useRef, useState, type KeyboardEvent } from 'react'

import { DESIGN_IDEAS } from '@/lib/design-ideas-data'

function TabArrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 8 14" fill="none" aria-hidden="true" focusable="false">
      <path
        d={direction === 'left' ? 'M7 1 1 7l6 6' : 'm1 1 6 6-6 6'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DesignIdeas() {
  const [activeId, setActiveId] = useState(DESIGN_IDEAS[0].id)
  const listRef = useRef<HTMLUListElement>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const activeCategory = DESIGN_IDEAS.find((category) => category.id === activeId) ?? DESIGN_IDEAS[0]

  const scrollTabs = (direction: -1 | 1) => {
    listRef.current?.scrollBy({ left: direction * 320, behavior: 'smooth' })
  }

  const selectCategory = (id: string, focusTab = false) => {
    setActiveId(id)
    if (focusTab) {
      tabRefs.current[id]?.focus()
      tabRefs.current[id]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % DESIGN_IDEAS.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + DESIGN_IDEAS.length) % DESIGN_IDEAS.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = DESIGN_IDEAS.length - 1

    if (nextIndex === null) return
    event.preventDefault()
    selectCategory(DESIGN_IDEAS[nextIndex].id, true)
  }

  return (
    <section className="ideas-section" aria-labelledby="ideas-title">
      <img
        className="ideas-section__bg"
        src="/images/home/ideas-bg.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />

      <div className="main-container">
        <div className="ideas-head">
          <h2 id="ideas-title">Design Ideas for Every Space</h2>
          <p>Because every corner holds a unique design potential.</p>
        </div>

        <div className="ideas-tabs">
          <button
            type="button"
            className="ideas-tabs__arrow"
            aria-label="Scroll design categories left"
            onClick={() => scrollTabs(-1)}
          >
            <TabArrow direction="left" />
          </button>

          <ul className="ideas-tabs__list" role="tablist" aria-label="Design idea categories" ref={listRef}>
            {DESIGN_IDEAS.map((category, index) => {
              const isActive = category.id === activeCategory.id
              return (
                <li key={category.id} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    id={`idea-tab-${category.id}`}
                    aria-selected={isActive}
                    aria-controls="idea-panel"
                    tabIndex={isActive ? 0 : -1}
                    className="ideas-tab"
                    ref={(node) => {
                      tabRefs.current[category.id] = node
                    }}
                    onClick={() => selectCategory(category.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    {category.label}
                  </button>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            className="ideas-tabs__arrow"
            aria-label="Scroll design categories right"
            onClick={() => scrollTabs(1)}
          >
            <TabArrow direction="right" />
          </button>
        </div>

        <div id="idea-panel" role="tabpanel" aria-labelledby={`idea-tab-${activeCategory.id}`}>
          <ul className="ideas-grid">
            {activeCategory.tiles.map((tile, index) => (
              <li key={`${activeCategory.id}-${index}`}>
                <a
                  className="ideas-tile"
                  href={tile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={tile.title}
                >
                  <img src={tile.image} alt="" width={310} height={240} loading="lazy" decoding="async" />
                  <span className="ideas-tile__shade" aria-hidden="true" />
                  <span className="ideas-tile__caption">{tile.title}</span>
                </a>
              </li>
            ))}

            <li>
              <a className="ideas-explore" href={activeCategory.exploreUrl} target="_blank" rel="noopener noreferrer">
                <span className="ideas-explore__eyebrow">Explore More</span>
                <span className="ideas-explore__title">{activeCategory.label} Designs</span>
                <span className="ideas-explore__btn">View All</span>
                <img
                  className="ideas-explore__art"
                  src="/images/home/ideas-explore.svg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </li>
          </ul>

          <a className="ideas-more" href={activeCategory.exploreUrl} target="_blank" rel="noopener noreferrer">
            Explore More Designs
          </a>
        </div>
      </div>
    </section>
  )
}
