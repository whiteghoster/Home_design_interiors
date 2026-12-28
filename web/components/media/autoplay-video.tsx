'use client'

import { useEffect, useRef } from 'react'

type AutoplayVideoProps = {
  src: string
  poster: string
  label: string
  className?: string
}

export function AutoplayVideo({ src, poster, label, className }: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let isVisible = false
    const syncPlayback = () => {
      if (isVisible && !reducedMotion.matches) {
        void video.play().catch(() => {})
      } else {
        video.pause()
      }
    }

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
          isVisible = entry.isIntersecting
          syncPlayback()
        }, { threshold: 0.2 })
      : null

    if (observer) observer.observe(video)
    else {
      isVisible = true
      syncPlayback()
    }

    reducedMotion.addEventListener('change', syncPlayback)
    return () => {
      observer?.disconnect()
      reducedMotion.removeEventListener('change', syncPlayback)
      video.pause()
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className={className}
      muted
      loop
      playsInline
      controls
      preload="none"
      poster={poster}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video.
    </video>
  )
}
