'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './WorksGrid.module.css'

gsap.registerPlugin(ScrollTrigger)

export interface Work {
  id: string
  title: string
  tag: string
  tagIcon: string
  coverImage: string
  category: string
  year: string
  description: string
}

interface WorksGridProps {
  works: Work[]
}

const categories = ['全部', '视频广告', '海报设计', '产品直通车', '品牌设计']

export default function WorksGrid({ works }: WorksGridProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeFilter, setActiveFilter] = useState('全部')

  const filteredWorks = activeFilter === '全部'
    ? works
    : works.filter(work => work.tag === activeFilter || work.category === activeFilter)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section title
      gsap.from('.works-title', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',
      })

      // Animate work cards on scroll
      gsap.from('.work-card', {
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
        },
        opacity: 0,
        y: 80,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [filteredWorks])

  return (
    <section ref={sectionRef} id="works" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={`works-title ${styles.title}`}>作品展示</h2>
          <p className={styles.subtitle}>
            商业广告片、宣传片、海报设计、电商详情图、短剧制作、数字人带货等全品类创意内容
          </p>
        </div>

        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeFilter === cat ? styles.active : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div ref={gridRef} className={styles.masonryGrid}>
          {filteredWorks.map((work, index) => (
            <article
              key={work.id}
              className={`work-card ${styles.card} ${index % 3 === 1 ? styles.tall : ''}`}
            >
              <a href={`/work/${work.id}`} className={styles.cardLink}>
                <div className={styles.imageWrapper}>
                  <img
                    src={work.coverImage}
                    alt={work.title}
                    className={styles.coverImage}
                    loading="lazy"
                  />
                  <div className={styles.imageOverlay}>
                    <span className={styles.viewProject}>查看项目</span>
                  </div>
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.workTitle}>{work.title}</h3>
                  <span className={styles.workTag}>
                    <span className={styles.tagIcon}>{work.tagIcon}</span>
                    {work.tag}
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export const worksData: Work[] = [
  {
    id: 'handan-tourism',
    title: '邯郸旅游广告宣传片',
    tag: '视频广告',
    tagIcon: '🎬',
    coverImage: '/images/work-1.jpg',
    category: 'video',
    year: '2024',
    description: '用纪录片质感呈现邯郸历史文化名城魅力',
  },
  {
    id: 'fenglianwuwu',
    title: '峰连万物广告片制作',
    tag: '视频广告',
    tagIcon: '🎬',
    coverImage: '/images/work-2.jpg',
    category: 'video',
    year: '2024',
    description: '品牌形象片打造，传递企业核心价值',
  },
  {
    id: 'commercial-ad',
    title: '商业广告片',
    tag: '视频广告',
    tagIcon: '🎬',
    coverImage: '/images/work-3.jpg',
    category: 'video',
    year: '2024',
    description: '多平台适配的商业广告创意制作',
  },
  {
    id: 'digital-human',
    title: '数字人带货女主播',
    tag: '视频广告',
    tagIcon: '🎬',
    coverImage: '/images/work-4.jpg',
    category: 'video',
    year: '2024',
    description: 'AI数字人电商直播解决方案',
  },
  {
    id: 'cosmetics',
    title: '化妆品直通车',
    tag: '产品直通车',
    tagIcon: '🛍️',
    coverImage: '/images/work-5.jpg',
    category: 'product',
    year: '2024',
    description: '美妆产品高转化视觉呈现',
  },
  {
    id: 'shampoo-ad',
    title: '鸟叔洗发水广告',
    tag: '海报设计',
    tagIcon: '🖼️',
    coverImage: '/images/work-6.jpg',
    category: 'poster',
    year: '2024',
    description: '洗护产品广告片与社交媒体物料',
  },
  {
    id: 'watch-ad',
    title: '手表产品海报',
    tag: '产品直通车',
    tagIcon: '🛍️',
    coverImage: '/images/work-7.jpg',
    category: 'product',
    year: '2024',
    description: '高端手表产品视觉呈现',
  },
  {
    id: 'shoes-ad',
    title: '皮鞋产品直通车',
    tag: '产品直通车',
    tagIcon: '🛍️',
    coverImage: '/images/work-8.jpg',
    category: 'product',
    year: '2024',
    description: '男鞋产品高转化视觉设计',
  },
  {
    id: 'logo-design',
    title: '品牌Logo设计',
    tag: '品牌设计',
    tagIcon: '✒️',
    coverImage: '/images/work-9.jpg',
    category: 'brand',
    year: '2024',
    description: '企业品牌形象Logo设计',
  },
  {
    id: 'handan-poster-1',
    title: '邯郸旅游海报',
    tag: '海报设计',
    tagIcon: '🖼️',
    coverImage: '/images/work-10.jpg',
    category: 'poster',
    year: '2024',
    description: '邯郸文旅系列海报设计',
  },
  {
    id: 'handan-poster-2',
    title: '邯郸风景海报',
    tag: '海报设计',
    tagIcon: '🖼️',
    coverImage: '/images/work-11.jpg',
    category: 'poster',
    year: '2024',
    description: '自然风光主题视觉设计',
  },
  {
    id: 'handan-poster-3',
    title: '邯郸文化海报',
    tag: '海报设计',
    tagIcon: '🖼️',
    coverImage: '/images/work-12.jpg',
    category: 'poster',
    year: '2024',
    description: '历史文化主题海报设计',
  },
  {
    id: 'handan-video-2',
    title: '邯郸旅游视频',
    tag: '视频广告',
    tagIcon: '🎬',
    coverImage: '/images/work-13.jpg',
    category: 'video',
    year: '2024',
    description: '短视频平台旅游宣传片',
  },
]
