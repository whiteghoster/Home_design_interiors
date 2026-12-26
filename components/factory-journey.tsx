'use client'

import { useRef, useState } from 'react'

export function FactoryJourney() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = () => {
    const video = videoRef.current
    if (!video) return
    setIsPlaying(true)
    void video.play().catch(() => {
      // Keep the native controls visible so playback can still be started manually.
    })
  }

  return (
    <section className="factory-section" aria-labelledby="factory-title">
      <div className="main-container">
        <h2 id="factory-title" className="factory-title">
          From Concept to Creation: Your Furniture&apos;s Journey
        </h2>

        <div className="factory-panel">
          <div className="factory-panel__copy">
            <p>
              See Your Kitchen
              <br />
              or Wardrobe
              <br />
              Come to Life
            </p>
            <img
              className="factory-panel__watermark"
              src="/images/home/factory-journey-watermark.svg"
              alt=""
              width={500}
              height={118}
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="factory-panel__media">
            <video
              ref={videoRef}
              className="factory-panel__video"
              poster="/images/home/factory-journey-poster.jpg"
              preload="none"
              playsInline
              controls={isPlaying}
            >
              Your browser does not support the video tag.
            </video>

            {!isPlaying && (
              <button
                type="button"
                className="factory-panel__play"
                aria-label="Play the modular factory tour video"
                onClick={handlePlay}
              >
                <img src="/images/home/youtube-icon.svg" alt="" width={57} height={40} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
