'use client'

import { getPasswordStrength, getSegmentColor } from '../utils/passwordStrength'

/**
 * Password strength meter — dark site design system.
 */
export default function PasswordStrength({ password }) {
  const { score, label, color } = getPasswordStrength(password)
  const segmentColor = getSegmentColor(score)

  if (!password) return null

  return (
    <div
      className="mt-2 space-y-1.5"
      aria-live="polite"
      aria-label={`Password strength: ${label}`}
    >
      <div className="flex gap-1" role="img" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => (
          <div
            key={segment}
            className="h-1 flex-1 rounded-sm overflow-hidden bg-[#262626]"
          >
            <div
              className={[
                'h-full rounded-sm transition-all duration-300 ease-out',
                segment <= score ? segmentColor : 'bg-transparent',
              ].join(' ')}
              style={{ width: segment <= score ? '100%' : '0%' }}
            />
          </div>
        ))}
      </div>
      <p className={`text-xs font-medium ${color}`}>
        Strength: <span>{label}</span>
      </p>
    </div>
  )
}
