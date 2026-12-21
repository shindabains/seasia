import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/types'

interface RelatedPortfoliosProps {
  currentProjectId: number
  projects: Project[]
  maxItems?: number
}

const RelatedPortfolios = ({ currentProjectId, projects, maxItems = 2 }: RelatedPortfoliosProps) => {
  const currentIndex = projects.findIndex(p => p.id === currentProjectId)
  const rotated = currentIndex >= 0
    ? [...projects.slice(currentIndex + 1), ...projects.slice(0, currentIndex)]
    : projects

  const currentProject = projects.find(p => p.id === currentProjectId)
  const relatedImageOverrides = currentProject?.relatedImages ?? []
  const relatedPortfolioOverrides = currentProject?.relatedPortfolios ?? []

  const relatedProjects = rotated
    .filter(p => p.id !== currentProjectId)
    .slice(0, maxItems)

  const overrideItems = relatedPortfolioOverrides.slice(0, maxItems)

  if (overrideItems.length === 0 && relatedProjects.length === 0) return null

  const cardClass = "no-underline text-inherit flex flex-col rounded-xl overflow-hidden bg-gray-50 relative transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] group"

  return (
    <section className="py-16 px-8 bg-white border-t border-gray-100 max-md:py-12 max-md:px-6">
      <div className="max-w-[1200px] mx-auto mb-8 flex flex-col gap-1">
        <span className="text-sm text-gray-500 font-normal">Related</span>
        <h2 className="text-[1.75rem] font-semibold text-[#1e3a5f] m-0 max-[480px]:text-2xl">Portfolios</h2>
      </div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 gap-6 max-[480px]:grid-cols-1 max-[480px]:gap-4">
        {overrideItems.length > 0 ? (
          overrideItems.map((item, index) => {
          if (item.id) {
              const targetProject = projects.find(p => p.id === item.id)
              const href = targetProject?.slug ? `/portfolio/${targetProject.slug}` : `/portfolio/${item.id}`
              return (
                <Link key={item.id} href={href} className={cardClass}>
                  <div className="w-full aspect-[4/3] overflow-hidden bg-gray-200 relative">
                    <Image src={item.image} alt={item.title} fill quality={100} className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 480px) 100vw, 50vw" />
                  </div>
                  <div className="absolute left-0 right-0 bottom-0 py-7 px-7 bg-gradient-to-b from-transparent to-black/70 text-white">
                    <h3 className="text-base font-semibold text-white m-0 mb-1 truncate">{item.title}</h3>
                    <p className="text-[0.8rem] text-white/85 m-0 leading-snug line-clamp-2 overflow-hidden">
                      {item.description}
                    </p>
                  </div>
                </Link>
              )
            }
            return (
              <div key={`${item.title}-${index}`} className={cardClass}>
                <div className="w-full aspect-[4/3] overflow-hidden bg-gray-200 relative">
                  <Image src={item.image} alt={item.title} fill quality={100} className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 480px) 100vw, 50vw" />
                </div>
                <div className="absolute left-0 right-0 bottom-0 py-7 px-7 bg-gradient-to-b from-transparent to-black/70 text-white">
                  <h3 className="text-base font-semibold text-white m-0 mb-1 truncate">{item.title}</h3>
                  <p className="text-[0.8rem] text-white/85 m-0 leading-snug line-clamp-2 overflow-hidden">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })
        ) : (
          relatedProjects.map((project, index) => (
            <Link key={project.id} href={`/portfolio/${project.slug}`} className={cardClass}>
              <div className="w-full aspect-[4/3] overflow-hidden bg-gray-200 relative">
                <Image src={relatedImageOverrides[index] || project.image} alt={project.title} fill quality={100} className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 480px) 100vw, 50vw" />
              </div>
              <div className="absolute left-0 right-0 bottom-0 py-7 px-7 bg-gradient-to-b from-transparent to-black/70 text-white">
                <h3 className="text-base font-semibold text-white m-0 mb-1 truncate">{project.title}</h3>
                <p className="text-[0.8rem] text-white/85 m-0 leading-snug line-clamp-2 overflow-hidden">
                  {project.description}
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
    </section>
  )
}

export default RelatedPortfolios
