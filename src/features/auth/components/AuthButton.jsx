'use client'

import { motion } from 'framer-motion'
import Spinner from '@/shared/components/ui/Spinner'

/**
 * CTA button — dark site design system.
 * Primary: yellow (#ffd119) bg with black text (matches site's CTA style).
 */
export default function AuthButton({
  label,
  loadingLabel,
  isLoading = false,
  disabled = false,
  onClick,
  type = 'submit',
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isLoading || disabled}
      whileHover={!isLoading && !disabled ? { scale: 1.01 } : {}}
      whileTap={!isLoading && !disabled ? { scale: 0.98 } : {}}
      className={[
        'w-full flex items-center justify-center gap-2',
        'py-2.5 px-4 rounded-sm text-sm font-semibold',
        'bg-[#ffd119] text-black',
        'transition-colors duration-150',
        'hover:bg-[#ffe066]',
        isLoading || disabled
          ? 'opacity-50 cursor-not-allowed'
          : 'cursor-pointer',
      ].join(' ')}
    >
      {isLoading && <Spinner size={16} className="text-black" />}
      {isLoading ? loadingLabel : label}
    </motion.button>
  )
}
