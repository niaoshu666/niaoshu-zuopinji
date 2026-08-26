'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import styles from './Hero.module.css'

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay failed, show static fallback
      })
    }

    // Entrance animation
    const ctx = gsap.context(() => {
      gsap.from(taglineRef.current, {
        opacity: 0,
        y: 40,
        duration: 1.2,
        delay: 0.5,
        ease: 'power3.out',
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className={styles.hero}>
      <div className={styles.videoContainer}>
        {isVideoLoaded ? (
          <video
            ref={videoRef}
            className={styles.video}
            muted
            loop
            playsInline
            poster="/images/hero.jpg"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/images/hero.jpg"
            alt="Hero"
            className={styles.video}
            style={{ objectFit: 'cover' }}
          />
        )}
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <p ref={taglineRef} className={styles.tagline}>
          把洞察锻造成视觉锤 把情绪提炼成社交币
        </p>
      </div>

      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
