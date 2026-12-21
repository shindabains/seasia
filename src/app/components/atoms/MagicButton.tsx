'use client'

import { ArrowUpRight } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'

export type MagicButtonVariant = 'primary' | 'secondary'

interface MagicButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: MagicButtonVariant
  children: React.ReactNode
}

const MagicButton = ({
  variant = 'secondary',
  children,
  className = '',
  ...props
}: MagicButtonProps) => {
  const baseStyles = `
    group inline-flex items-center gap-2
    rounded-full
    px-4 py-2
    text-sm font-medium
    transition-all duration-300
    cursor-pointer
  `

  const variantStyles = {
    primary: `
      bg-gray-900 text-white border border-gray-900
      hover:bg-[#337BFF]
    `,
    secondary: `
      bg-white text-gray-900 border border-gray-300
      hover:bg-[#337BFF] hover:text-white
    `,
  }

  const iconStyles = {
    primary: `
      bg-white text-gray-900
      group-hover:translate-x-1 group-hover:rotate-45
    `,
    secondary: `
      bg-[#337BFF] text-white
      group-hover:translate-x-1 group-hover:rotate-45
      
      
    `,
  }

  return (
    <button
      type="button"
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span>

      <span
        className={`
          flex h-6 w-6 items-center justify-center
          rounded-full
          transition-transform duration-300
          ${iconStyles[variant]}
        `}
        aria-hidden
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
      </span>
    </button>
  )
}

export default MagicButton
