'use client'

/**
 * "or continue with" divider — dark site design system.
 */
export default function AuthDivider({ label = 'or continue with' }) {
  return (
    <div className="flex items-center gap-3 my-2">
      <div className="flex-1 h-px bg-[#262626]" aria-hidden="true" />
      <span className="text-xs text-[#555555] whitespace-nowrap font-medium uppercase tracking-widest">
        {label}
      </span>
      <div className="flex-1 h-px bg-[#262626]" aria-hidden="true" />
    </div>
  )
}
