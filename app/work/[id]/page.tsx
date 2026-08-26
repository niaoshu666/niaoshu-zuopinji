import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '../../components/Navbar'
import CaseStudy from '../../components/CaseStudy'
import { caseStudiesData } from '../../data/caseStudies'

interface PageProps {
  params: { id: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const data = caseStudiesData[params.id]
  if (!data) {
    return {
      title: '项目未找到',
    }
  }

  return {
    title: `${data.title} | 策划作品`,
    description: data.subtitle,
    openGraph: {
      title: `${data.title} | 策划作品`,
      description: data.subtitle,
    },
  }
}

export async function generateStaticParams() {
  return Object.keys(caseStudiesData).map((id) => ({
    id,
  }))
}

export default function WorkPage({ params }: PageProps) {
  const data = caseStudiesData[params.id]

  if (!data) {
    notFound()
  }

  return (
    <>
      <Navbar />
      <CaseStudy data={data} />
    </>
  )
}
