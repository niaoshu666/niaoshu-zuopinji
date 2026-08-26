'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './CaseStudy.module.css'

gsap.registerPlugin(ScrollTrigger)

interface Metric {
  label: string
  value: string
  change?: string
  trend?: 'up' | 'down'
}

interface ContentBlock {
  type: 'text' | 'image' | 'quote'
  content?: string
  imageSrc?: string
}

export interface CaseStudyData {
  title: string
  subtitle: string
  tag: string
  tagIcon: string
  client: string
  year: string
  insight: {
    title: string
    subtitle: string
    painPoints: string[]
    data: Metric[]
  }
  execution: {
    title: string
    subtitle: string
    kv: string
    slogan: string
    contentBlocks: ContentBlock[]
  }
  impact: {
    title: string
    subtitle: string
    metrics: Metric[]
    testimonials: { quote: string; author: string; role: string }[]
  }
}

interface CaseStudyProps {
  data: CaseStudyData
}

export default function CaseStudy({ data }: CaseStudyProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section animations
      gsap.utils.toArray<HTMLElement>('.case-section').forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power3.out',
        })
      })

      // Metric counters animation
      gsap.utils.toArray<HTMLElement>('.metric-value').forEach((el) => {
        const value = el.getAttribute('data-value') || '0'
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
          textContent: value,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
        })
      })

      // Stagger animations for lists
      gsap.utils.toArray<HTMLElement>('.stagger-item').forEach((item, i) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
          },
          opacity: 0,
          x: -30,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'power2.out',
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.caseStudy}>
      {/* Hero */}
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.tag}>
            <span className={styles.tagIcon}>{data.tagIcon}</span>
            {data.tag}
          </span>
          <h1 className={styles.title}>{data.title}</h1>
          <p className={styles.subtitle}>{data.subtitle}</p>
          <div className={styles.meta}>
            <span>{data.client}</span>
            <span className={styles.metaDivider}>|</span>
            <span>{data.year}</span>
          </div>
        </div>
      </header>

      {/* Section 1: Insight */}
      <section className={`case-section ${styles.section}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>01</span>
            <h2 className={styles.sectionTitle}>{data.insight.title}</h2>
            <p className={styles.sectionSubtitle}>{data.insight.subtitle}</p>
          </div>

          <div className={styles.insightGrid}>
            <div className={styles.painPoints}>
              <h3 className={styles.painTitle}>市场痛点</h3>
              <ul className={styles.painList}>
                {data.insight.painPoints.map((point, i) => (
                  <li key={i} className={`stagger-item ${styles.painItem}`}>
                    <span className={styles.painBullet} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.dataCards}>
              {data.insight.data.map((metric, i) => (
                <div key={i} className={styles.dataCard}>
                  <span className={`metric-value ${styles.dataValue}`} data-value={metric.value}>
                    {metric.value}
                  </span>
                  <span className={styles.dataLabel}>{metric.label}</span>
                  {metric.change && (
                    <span className={`${styles.dataChange} ${metric.trend === 'up' ? styles.up : styles.down}`}>
                      {metric.change}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Execution */}
      <section className={`case-section ${styles.section} ${styles.executionSection}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>02</span>
            <h2 className={styles.sectionTitle}>{data.execution.title}</h2>
            <p className={styles.sectionSubtitle}>{data.execution.subtitle}</p>
          </div>

          <div className={styles.executionGrid}>
            <div className={styles.kvWrapper}>
              <img src={data.execution.kv} alt="主视觉" className={styles.kvImage} />
              <div className={styles.sloganOverlay}>
                <blockquote className={styles.slogan}>{data.execution.slogan}</blockquote>
              </div>
            </div>

            <div className={styles.contentBlocks}>
              {data.execution.contentBlocks.map((block, i) => (
                <div key={i} className={styles.contentBlock}>
                  {block.type === 'text' && <p>{block.content}</p>}
                  {block.type === 'quote' && (
                    <blockquote className={styles.blockQuote}>{block.content}</blockquote>
                  )}
                  {block.type === 'image' && block.imageSrc && (
                    <img src={block.imageSrc} alt="" className={styles.blockImage} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Impact */}
      <section className={`case-section ${styles.section} ${styles.impactSection}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>03</span>
            <h2 className={styles.sectionTitle}>{data.impact.title}</h2>
            <p className={styles.sectionSubtitle}>{data.impact.subtitle}</p>
          </div>

          <div className={styles.metricsGrid}>
            {data.impact.metrics.map((metric, i) => (
              <div key={i} className={styles.metricCard}>
                <div className={styles.metricVisual}>
                  <svg viewBox="0 0 100 100" className={styles.metricRing}>
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="var(--color-border)"
                      strokeWidth="6"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="6"
                      strokeDasharray={`${parseFloat(metric.value) * 2.83} 283`}
                      strokeLinecap="round"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <span className={`metric-value ${styles.metricValue}`}>{metric.value}</span>
                </div>
                <span className={styles.metricLabel}>{metric.label}</span>
                {metric.change && (
                  <span className={`${styles.metricChange} ${metric.trend === 'up' ? styles.up : styles.down}`}>
                    {metric.change}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className={styles.testimonials}>
            {data.impact.testimonials.map((testimonial, i) => (
              <blockquote key={i} className={styles.testimonial}>
                <p className={styles.testimonialQuote}>"{testimonial.quote}"</p>
                <footer className={styles.testimonialAuthor}>
                  <span className={styles.authorName}>{testimonial.author}</span>
                  <span className={styles.authorRole}>{testimonial.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <nav className={styles.caseNav}>
        <a href="/#works" className={styles.navLink}>
          <span className={styles.navArrow}>←</span>
          返回作品列表
        </a>
      </nav>
    </section>
  )
}
