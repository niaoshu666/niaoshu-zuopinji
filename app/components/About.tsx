'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './About.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-image', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        opacity: 0,
        x: -60,
        duration: 1.2,
        ease: 'power3.out',
      })

      gsap.from('.about-content > *', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.imageColumn}>
            <div className={styles.imageWrapper}>
              <img
                src="/images/about.jpg"
                alt="作品集"
                className={styles.image}
              />
              <div className={styles.imageOverlay} />
            </div>
          </div>

          <div className={`about-content ${styles.content}`}>
            <span className={styles.label}>创意方法</span>
            <h2 className={styles.title}>视觉锤穿透心智<br />跨媒体触达用户</h2>

            <div className={styles.philosophy}>
              <p>
                我们专注于商业广告片、宣传片、海报设计、电商详情图、短剧制作、数字人带货等全品类视觉内容创作，用创意为品牌赋能。
              </p>
              <p>
                从前期的创意策划到后期的视觉执行，我们提供一站式广告创意服务，让每一帧画面都传递品牌价值。
              </p>
              <p>
                覆盖抖音、小红书、微信等主流平台，助力品牌实现全域营销传播。
              </p>
            </div>

            <div className={styles.principles}>
              <div className={styles.principle}>
                <span className={styles.principleNumber}>01</span>
                <div className={styles.principleContent}>
                  <h4>洞察</h4>
                  <p>精准分析品牌调性与目标用户</p>
                </div>
              </div>
              <div className={styles.principle}>
                <span className={styles.principleNumber}>02</span>
                <div className={styles.principleContent}>
                  <h4>创意</h4>
                  <p>打造具有传播力的视觉内容</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
