import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/types'
import MagicButton from '../atoms/MagicButton'

interface ProjectCardProps {
  project: Project
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="group relative h-full overflow-hidden rounded-xl border-2 border-transparent bg-white transition-all duration-300 hover:rounded-tr-[64px] hover:border-gray-300">
      {/* Image */}
      <div className="relative 2xl:min-h-[220px] h-[264px] bg-gray-100">
        <Image
          src={project.image}
          alt={project.title}
          fill
          quality={100}
          className="object-cover"
          sizes="(max-width: 1536px) 100vw, 400px"
        />

        {/* Base gradient for readability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/95 via-black/75 to-transparent" />

        {/* Hover overlay */}
        <div className="pointer-events-none absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Title + industry (fallback to description) */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
          <div className="mb-1 text-lg font-semibold text-white drop-shadow">
            {project.title}
          </div>

          <p className="w-fit rounded-full bg-white/16 backdrop-blur-sm px-4 py-1 text-sm 2xl:text-xs text-white line-clamp-1">
            {project.industry || project.description}
          </p>
        </div>

        {/* Center button */}
        <div className="absolute inset-0 z-30 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Link href={`/portfolio/${project.slug}`}>
            <MagicButton
              className="
                hover:border-transparent
                hover:bg-[#337BFF]
                hover:text-white
              "
            >
              View project
            </MagicButton>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
