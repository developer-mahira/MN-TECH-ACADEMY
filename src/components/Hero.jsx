import { useEffect, useRef, useState } from 'react'
import heroVideo from '../assets/hero-code-video.mp4'
import AppLink from './AppLink'

const VIDEO_QUERY = '(min-width: 900px) and (prefers-reduced-motion: no-preference)'

const checkCanPlayVideo = () => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia(VIDEO_QUERY).matches
  }
  return false
}

export default function Hero() {
  const [useVideo, setUseVideo] = useState(checkCanPlayVideo)
  const videoRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia(VIDEO_QUERY)
    const update = () => setUseVideo(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (useVideo && videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [useVideo])

  return (
    <section className="hero">
      <div className="hero-fallback" aria-hidden="true" />
      {useVideo && (
        <video
          ref={videoRef}
          className="hero-video-bg"
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
      )}
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-eyebrow">Practical technology training for your next step</div>
        <h1>
          Learn to build <em>real digital products.</em>
        </h1>
        <p className="lead">
          Learn technology through practical lessons, real projects, and clear
          guidance — whether you are starting fresh or building your next skill.
        </p>
        <div className="hero-actions">
          <AppLink href="/enroll" className="btn-primary">Reserve your seat</AppLink>
          <a href="#curriculum" className="btn-ghost">See the curriculum</a>
        </div>
      </div>
    </section>
  )
}
