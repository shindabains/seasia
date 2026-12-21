import { useState, useMemo } from 'react'
import Image from 'next/image'
import type { GalleryRow } from '@/types/index'
import ImageLightbox from './ImageLightbox'
import { ArrowUpRight } from 'lucide-react'

interface ProjectGalleryProps {
  gallery: GalleryRow[]
  projectTitle: string
  projectId: number
  /** When false, gallery images do not open in a fullscreen modal (e.g. on public project detail). Default true for admin preview. */
  enableLightbox?: boolean
  renderOverlay?: (args: { rowIndex: number; imageIndex: number; imageSrc: string }) => React.ReactNode
}

const ProjectGallery = ({ gallery, projectTitle, projectId, enableLightbox = true, renderOverlay }: ProjectGalleryProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const { uniqueImages, indexMap } = useMemo(() => {
    const flattened = gallery.flatMap(row => row.images)
    const unique: string[] = []
    const map = new Map<number, number>()
    flattened.forEach((src, index) => {
      let uniqueIndex = unique.indexOf(src)
      if (uniqueIndex === -1) {
        uniqueIndex = unique.length
        unique.push(src)
      }
      map.set(index, uniqueIndex)
    })
    return { uniqueImages: unique, indexMap: map }
  }, [gallery])

  const resolvedLightboxImages = useMemo(() => uniqueImages, [uniqueImages])

  const rowStartIndices = useMemo(() => {
    let startIndex = 0
    return gallery.map(row => {
      const currentIndex = startIndex
      startIndex += row.images.length
      return currentIndex
    })
  }, [gallery])

  const openLightboxAt = (imageSrc: string, index: number) => {
    const directIndex = resolvedLightboxImages.indexOf(imageSrc)
    const baseIndex = directIndex >= 0 ? directIndex : indexMap.get(index) ?? 0
    const clampedIndex = Math.min(Math.max(baseIndex, 0), resolvedLightboxImages.length - 1)
    setLightboxIndex(clampedIndex)
    setLightboxOpen(true)
  }

  const renderGalleryItem = (
    imageSrc: string,
    alt: string,
    index: number,
    rowIndex: number,
    imageIndexInRow: number,
    options?: { matchHeight?: boolean }
  ) => {
    const matchHeight = options?.matchHeight ?? false

    return (
    <div className={`group relative overflow-hidden transition-transform duration-300 rounded-xl border-3 border-white hover:border-gray-100 ${matchHeight ? 'h-full' : ''}`}>
      <Image
        src={imageSrc}
        alt={alt}
        width={1600}
        height={900}
        quality={100}
        className={`
      w-full ${matchHeight ? 'h-full object-cover' : 'h-auto object-fill'}
      transition-transform duration-500
      
    `}
      />

      {/* Layout / admin overlays (optional) */}
      {renderOverlay && (
        <div className="pointer-events-auto absolute left-3 top-3 z-[6]">
          {renderOverlay({ rowIndex, imageIndex: imageIndexInRow, imageSrc })}
        </div>
      )}

      {/* Center expand button – only when lightbox is enabled (e.g. admin preview) */}
      {enableLightbox && (
        <button
          onClick={() => openLightboxAt(imageSrc, index)}
          aria-label="Expand image"
          className="
      absolute inset-0 z-[5]
      flex items-center justify-center
      opacity-0 group-hover:opacity-100
      transition-opacity duration-300
    "
        >
          <span className="relative flex items-center justify-center">
            {/* Pulse rings */}
            <span
              className="
          absolute inset-0 rounded-full
          bg-[#337BFF]/30
          scale-100
          opacity-0
          group-hover:opacity-100
          group-hover:animate-ping
        "
            />
            <span
              className="
          absolute inset-0 rounded-full
          bg-[#337BFF]/20
          scale-125
          opacity-0
          group-hover:opacity-100
          group-hover:animate-ping
          [animation-delay:200ms]
        "
            />

            {/* Main button */}
            <span
              className="
          relative z-10
          flex items-center justify-center
          size-14 group-hover:size-20
          rounded-full
          bg-[#337BFF84]
          backdrop-blur-sm
          shadow-lg
          transition-all duration-300 ease-out
          group-hover:scale-110
          active:scale-95
          cursor-pointer
          
        "
            >
              <ArrowUpRight
                className="
            size-6 group-hover:size-8
            text-white
            transition-all duration-300
            group-hover:rotate-45
          "
                strokeWidth={2.2}
              />
            </span>
          </span>
        </button>
      )}
    </div>
    )
  }

  const renderRow = (row: GalleryRow, rowIndex: number) => {
    switch (row.type) {
      case 'full':
        return (
          <div key={rowIndex} className="flex gap-4 items-center justify-start w-full">
            {row.images.slice(0, 1).map((image: string, imgIndex: number) => (
              <div key={image} className="flex-1 w-full">
                {renderGalleryItem(
                  image,
                  `${projectTitle} - ${rowIndex + 1}`,
                  (rowStartIndices[rowIndex] ?? 0) + imgIndex,
                  rowIndex,
                  imgIndex
                )}
              </div>
            ))}
          </div>
        )

      case 'two-column':
        // Column layout removed: render each image as its own full-width row
        return (
          <div key={rowIndex} className="flex flex-col gap-4">
            {row.images.map((image: string, imgIndex: number) => (
              <div key={image} className="flex gap-4 items-center justify-start w-full">
                <div className="flex-1 w-full">
                  {renderGalleryItem(
                    image,
                    `${projectTitle} - ${rowIndex + 1}`,
                    (rowStartIndices[rowIndex] ?? 0) + imgIndex,
                    rowIndex,
                    imgIndex
                  )}
                </div>
              </div>
            ))}
          </div>
        )

      case 'three-column':
        return (
          <div key={rowIndex} className="flex gap-4 items-center justify-start w-full">
            {row.images.slice(0, 3).map((image: string, imgIndex: number) => (
              <div key={image} className="flex-1">
                {renderGalleryItem(
                  image,
                  `${projectTitle} - ${rowIndex + 1}`,
                  (rowStartIndices[rowIndex] ?? 0) + imgIndex,
                  rowIndex,
                  imgIndex
                )}
              </div>
            ))}
          </div>
        )

      case 'left-large':
        return (
          <div key={rowIndex} className="flex gap-4 items-stretch w-full max-[968px]:flex-col">
            {row.images[0] && (
              <div className="flex-1 flex items-center max-[968px]:w-full">
                {renderGalleryItem(
                  row.images[0],
                  `${projectTitle} - ${rowIndex + 1}.1`,
                  (rowStartIndices[rowIndex] ?? 0),
                  rowIndex,
                  0
                )}
              </div>
            )}
            <div className="flex-1 flex flex-col gap-4 max-[968px]:w-full">
              {row.images.slice(1, 3).map((image: string, imgIndex: number) => (
                <div key={image} className="w-full">
                  {renderGalleryItem(
                    image,
                    `${projectTitle} - ${rowIndex + 1}`,
                    (rowStartIndices[rowIndex] ?? 0) + imgIndex + 1,
                    rowIndex,
                    imgIndex + 1
                  )}
                </div>
              ))}
            </div>
          </div>
        )

      case 'right-large':
        return (
          <div key={rowIndex} className="flex gap-4 items-stretch w-full max-[968px]:flex-col">
            <div className="flex-1 flex flex-col gap-4 max-[968px]:w-full">
              {row.images.slice(0, 2).map((image: string, imgIndex: number) => (
                <div key={image} className="w-full">
                  {renderGalleryItem(
                    image,
                    `${projectTitle} - ${rowIndex + 1}`,
                    (rowStartIndices[rowIndex] ?? 0) + imgIndex,
                    rowIndex,
                    imgIndex
                  )}
                </div>
              ))}
            </div>
            {row.images[2] && (
              <div className="flex-1 flex items-center max-[968px]:w-full">
                {renderGalleryItem(
                  row.images[2],
                  `${projectTitle} - ${rowIndex + 1}.3`,
                  (rowStartIndices[rowIndex] ?? 0) + 2,
                  rowIndex,
                  2
                )}
              </div>
            )}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <>
      <section className="container mx-auto py-8 px-8 flex flex-col gap-4 bg-white max-[968px]:px-6 max-[640px]:p-4 max-[640px]:gap-3">
        {gallery.map((row, index) => renderRow(row, index))}
      </section>

      {enableLightbox && (
        <ImageLightbox
          key={projectId}
          images={resolvedLightboxImages}
          initialIndex={lightboxIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          projectTitle={projectTitle}
        />
      )}
    </>
  )
}

export default ProjectGallery
