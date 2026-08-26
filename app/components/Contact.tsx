'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Contact.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-content > *', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={`contact-content ${styles.content}`}>
          <span className={styles.label}>联络片场</span>
          <h2 className={styles.title}>准备好开始了吗？</h2>
          <p className={styles.subtitle}>
            预约一场创意对话，让数据与直觉碰撞出新的可能性
          </p>

          <div className={styles.cta}>
            <a href="mailto:hello@adcreative.cn" className={styles.ctaButton}>
              <span className={styles.ctaText}>预约创意对话</span>
              <span className={styles.ctaArrow}>→</span>
            </a>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <span className={styles.linkLabel}>邮箱</span>
              <a href="mailto:hello@adcreative.cn" className={styles.link}>
                hello@adcreative.cn
              </a>
            </div>
            <div className={styles.linkGroup}>
              <span className={styles.linkLabel}>微信</span>
              <span className={styles.link}>chuangzuo-studio</span>
            </div>
            <div className={styles.linkGroup}>
              <span className={styles.linkLabel}>Behance</span>
              <a href="https://behance.net/chuangzuo" className={styles.link} target="_blank" rel="noopener noreferrer">
                @chuangzuo
              </a>
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <p className={styles.copyright}>
            © 2024 广告策划作品集. All rights reserved.
          </p>
          <p className={styles.tagline}>
            视觉锤穿透心智，跨媒体触达用户。
          </p>
        </footer>
      </div>
    </section>
  )
}
