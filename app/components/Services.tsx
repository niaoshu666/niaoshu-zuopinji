'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Services.module.css'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    number: '01',
    title: '广告片制作',
    description: '商业广告片、旅游宣传片、产品视频等创意拍摄与制作。用电影级质感呈现品牌故事，传递核心价值。',
    icon: '🎬',
    features: ['商业广告片', '旅游宣传片', '产品直通车', '品牌形象片'],
  },
  {
    number: '02',
    title: '视觉设计',
    description: '海报设计、社交媒体配图、电商主图等平面视觉创作。用视觉语言抓住用户注意力，提升品牌辨识度。',
    icon: '🖼️',
    features: ['海报设计', '社交媒体配图', '电商主图', '品牌视觉升级'],
  },
  {
    number: '03',
    title: '数字人解决方案',
    description: 'AI数字人直播、视频制作、带货源。低成本高效率的数字化内容生产方式，赋能电商与品牌营销。',
    icon: '🤖',
    features: ['数字人直播', '数字人视频', 'AI带货', '虚拟主播定制'],
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        opacity: 0,
        y: 80,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      })

      gsap.from('.service-header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>服务内容</span>
          <h2 className={`service-header ${styles.title}`}>全品类视觉创意<br />一站式内容服务</h2>
          <p className={`service-header ${styles.subtitle}`}>
            从创意策划到视觉执行，覆盖广告片、海报、数字人等全品类内容
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service) => (
            <article key={service.number} className={`service-card ${styles.card}`}>
              <div className={styles.cardHeader}>
                <span className={styles.number}>{service.number}</span>
                <span className={styles.icon}>{service.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
              <ul className={styles.features}>
                {service.features.map((feature, i) => (
                  <li key={i} className={styles.feature}>
                    <span className={styles.featureBullet} />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
