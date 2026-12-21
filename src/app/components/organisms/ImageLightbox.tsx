import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

interface ImageLightboxProps {
  images: string[]
  initialIndex: number
  isOpen: boolean
  onClose: () => void
  projectTitle: string
}

const ImageLightbox = ({
  images,
  initialIndex,
  isOpen,
  onClose,
  projectTitle,
}: ImageLightboxProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)

  // Reset index when lightbox opens
  useEffect(() => {
    if (isOpen) setCurrentIndex(initialIndex)
  }, [isOpen, initialIndex])

  // Hide page scrollbar when lightbox is open
  useEffect(() => {
    const originalOverflowHtml = document.documentElement.style.overflow
    const originalOverflowBody = document.body.style.overflow

    if (isOpen) {
      document.documentElement.style.overflow = "hidden"
      document.body.style.overflow = "hidden"
    } else {
      document.documentElement.style.overflow = originalOverflowHtml
      document.body.style.overflow = originalOverflowBody
    }

    return () => {
      document.documentElement.style.overflow = originalOverflowHtml
      document.body.style.overflow = originalOverflowBody
    }
  }, [isOpen])

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }, [images.length])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[1000] bg-black/95"
      onClick={onClose}
    >
      {/* Scrollable lightbox content */}
      <div
        className="relative h-full w-full overflow-y-auto px-6 py-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="
            fixed top-6 right-6 z-30
            w-14 h-14
            bg-white/10 text-white
            rounded-full
            flex items-center justify-center
            transition hover:bg-white/20 hover:scale-105
          "
        >
          <X size={30} />
        </button>

        {/* Left arrow */}
        {images.length > 1 && (
          <button
            onClick={goToPrevious}
            className="
              fixed left-6 top-1/2 -translate-y-1/2 z-30
              w-14 h-14
              bg-white/10 text-white
              rounded-full
              flex items-center justify-center
              transition hover:bg-white/20 hover:scale-105
            "
          >
            <ChevronLeft size={48} />
          </button>
        )}

        {/* Right arrow */}
        {images.length > 1 && (
          <button
            onClick={goToNext}
            className="
              fixed right-6 top-1/2 -translate-y-1/2 z-30
              w-14 h-14
              bg-white/10 text-white
              rounded-full
              flex items-center justify-center
              transition hover:bg-white/20 hover:scale-105
            "
          >
            <ChevronRight size={48} />
          </button>
        )}

        {/* Image */}
        <div className="flex justify-center">
          <Image
            key={currentIndex}
            src={images[currentIndex]}
            alt={`${projectTitle} - ${currentIndex + 1}`}
            width={1400}
            height={1000}
            quality={100}
            priority
            className="
              w-auto max-w-[90vw]
              h-auto max-h-none
              rounded-2xl
              shadow-[0_20px_60px_rgba(0,0,0,0.6)]
              border-4 border-white/12
              transition-all duration-500 ease-out
              animate-[fadeIn_0.45s_ease-out]
            "
          />
        </div>

        {/* Counter */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm z-30">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  )
}

export default ImageLightbox
