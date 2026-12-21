'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'

interface PortfolioPaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

const PortfolioPagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PortfolioPaginationProps) => {
  if (totalPages <= 1) return null

  return (
    <div className="mt-16 flex flex-wrap items-center justify-center gap-3">

    {/* Previous */}
    <button
      onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
      disabled={currentPage === 1}
      className="
        group flex items-center justify-center
        h-10 w-10 rounded
        bg-gray-100 text-gray-600
        transition-all duration-200
        hover:bg-[#337BFF] hover:text-white
        disabled:opacity-40 disabled:pointer-events-none
        disabled:cursor-not-allowed
      "
    >
      <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
    </button>
  
    {/* Page numbers */}
    {Array.from({ length: totalPages }).map((_, index) => {
      const page = index + 1
      const isActive = page === currentPage
  
      return (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`
            flex h-8 w-10 cursor-pointer items-center justify-center
            rounded text-sm font-medium
            transition-all duration-200
            ${
              isActive
                ? 'bg-[#337BFF] text-white shadow-sm scale-105'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }
          `}
        >
          {page}
        </button>
      )
    })}
  
    {/* Next */}
    <button
      onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
      disabled={currentPage === totalPages}
      className="
        group flex items-center justify-center
        h-8 w-10 rounded
        bg-gray-100 text-gray-600
        transition-all duration-200
        hover:bg-[#337BFF] hover:text-white
        cursor-pointer
        disabled:opacity-40 disabled:pointer-events-none
        disabled:cursor-not-allowed
      "
    >
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </button>
  
  </div>
  )
}

export default PortfolioPagination
