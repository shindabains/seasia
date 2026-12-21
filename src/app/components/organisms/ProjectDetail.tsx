'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import ProjectGallery from './ProjectGallery'
import RelatedPortfolios from './RelatedPortfolios'
import type { GalleryRow } from '@/types/index'
import type { PortfolioEntry } from '@/lib/db/models'
import MagicButton from '../atoms/MagicButton'

type ActiveTab = 'scope' | 'result'

interface ProjectDetailProps {
  id: string
}

type ProjectDetailProject = PortfolioEntry & { _id?: string }

export default function ProjectDetail({ id }: ProjectDetailProps) {
  const [_activeTab, _setActiveTab] = useState<ActiveTab>('scope')
  const [project, setProject] = useState<ProjectDetailProject | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true)
        const res = await fetch(`/api/portfolios/${id}`)

        if (!res.ok) {
          setProject(null)
          return
        }

        const data = await res.json()
        setProject(data.project || null)
      } catch (err) {
        console.error('Error loading project', err)
        setProject(null)
      } finally {
        setLoading(false)
      }
    }

    fetchProject()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-500">Loading project...</p>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Link href="/portfolio">
          <MagicButton className="hover:border-transparent">
            Back to Projects
          </MagicButton>
        </Link>
      </div>
    )
  }

  const defaultOverview = `We developed a comprehensive ${project.description.toLowerCase()} solution for ${
    project.client || project.title
  }, focusing on user experience and modern design principles.`

  const defaultScope = {
    description: `Seasia served as the lead digital partner for ${
      project.client || project.title
    }, managing branding, website design, development, SEO, analytics, and automation.`,
    chips: ['Design', 'Development', 'SEO'],
  }

  const defaultResult = {
    description: `Through our comprehensive approach, we delivered a highly optimized digital experience for ${
      project.client || project.title
    }.`,
    chips: ['Analytics', 'Optimization', 'Growth'],
  }

  const scopeData = project.scope || defaultScope
  const resultData = project.result || defaultResult

  const gallery = buildEffectiveGallery(project)

  return (
    <div className="min-h-screen bg-white">
      
      {/* NAV */}
      <nav className="sticky top-0 z-[100] bg-white border-b border-gray-100 mb-6">
        <div className="max-w-[1440px] mx-auto px-6 py-6 flex items-center">
          <Link href="/portfolio">
            <MagicButton className="hover:border-transparent">
              Back to Projects
            </MagicButton>
          </Link>
        </div>
      </nav>

{/* PROJECT INTRO */}
<section className="py-5">
  <div className="max-w-[1440px] mx-auto border-3 rounded-2xl border-gray-100/64 shadow">

    {/* Overview */}
    <div className="flex gap-12 px-6 py-6 max-[768px]:flex-col">
      <div className="w-[220px] shrink-0">
        <span className="text-sm text-gray-400">Project</span>
        <h2 className="text-[26px] font-semibold text-[#1e3a5f]">
          Overview
        </h2>
      </div>

      <p className="text-gray-600 leading-relaxed ">
        {project.overview || defaultOverview}
      </p>
    </div>

    {/* Scope */}
    <div className="flex gap-12 px-6 py-6 border-t border-gray-100 max-[768px]:flex-col">
      <h3 className="w-[220px] shrink-0 text-base font-semibold text-[#337BFF]">
        Scope
      </h3>

      <div className="flex flex-wrap gap-2">
        {scopeData.chips.map((chip: string, i: number) => (
          <span
            key={i}
            className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>

    {/* Results */}
    <div className="flex gap-12 px-6 py-6 border-t border-gray-100 max-[768px]:flex-col">
      <h3 className="w-[220px] shrink-0 text-base font-semibold text-[#337BFF]">
        Results
      </h3>

      <div className="flex flex-wrap gap-2">
        {resultData.chips.map((chip: string, i: number) => (
          <span
            key={i}
            className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>

  </div>
</section>


      {/* GALLERY */}
      <ProjectGallery
        gallery={gallery}
        projectTitle={project.title}
        projectId={project.projectId}
        enableLightbox={false}
      />

      <RelatedPortfolios
        currentProjectId={project.projectId}
        projects={[]}
      />
    </div>
  )
}

function generateDefaultGallery(
  project: Pick<PortfolioEntry, 'laptopImage' | 'screenshots' | 'image'>
): GalleryRow[] {

  const sources: string[] = []

  if (project.laptopImage) sources.push(project.laptopImage)

  if (project.screenshots?.length) {
    sources.push(...project.screenshots)
  } else if (project.image) {
    sources.push(project.image)
  }

  return sources.map((src) => ({
    type: 'full',
    images: [src],
  }))
}

function buildEffectiveGallery(project: ProjectDetailProject): GalleryRow[] {

  const availableSources = new Set<string>()

  if (project.laptopImage) availableSources.add(project.laptopImage)
  if (project.image) availableSources.add(project.image)

  if (project.screenshots?.length) {
    project.screenshots.forEach((src) => availableSources.add(src))
  }

  const usedSources = new Set<string>()
  const cleaned: GalleryRow[] = []

  if (project.gallery && project.gallery.length > 0) {
    for (const row of project.gallery) {
      const filteredImages = row.images.filter((src) =>
        availableSources.has(src)
      )

      if (filteredImages.length === 0) continue

      filteredImages.forEach((src) => usedSources.add(src))

      // Two-column layout removed: expand to full-width rows (one image per row)
      if (row.type === 'two-column') {
        filteredImages.forEach((src) =>
          cleaned.push({ type: 'full', images: [src] })
        )
      } else {
        cleaned.push({
          ...row,
          type: row.type,
          images: filteredImages,
        })
      }
    }
  }

  if (project.screenshots?.length) {
    for (const src of project.screenshots) {
      if (availableSources.has(src) && !usedSources.has(src)) {
        cleaned.push({
          type: 'full',
          images: [src],
        })
      }
    }
  }

  if (cleaned.length > 0) return cleaned

  return generateDefaultGallery(project)
}
