import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '广告策划作品集 | 视觉锤与跨媒体叙事',
  description: '专注商业广告片、宣传片、海报设计、电商详情图、短剧制作、数字人带货等全品类视觉内容创作，用创意为品牌赋能。',
  keywords: '广告策划, 商业广告片, 宣传片, 海报设计, 电商详情图, 短剧制作, 视觉设计, 数字人, 跨媒体叙事',
  openGraph: {
    title: '广告策划作品集 | 视觉锤与跨媒体叙事',
    description: '专注商业广告片、宣传片、海报设计、电商详情图、短剧制作、数字人带货等全品类创意内容。',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
