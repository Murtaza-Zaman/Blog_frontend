/**
 * Calculates password strength score and returns label + color class.
 * Score: 0–4 based on met criteria.
 */
export function getPasswordStrength(password) {
  if (!password) {
    return { score: 0, label: 'Too weak', color: 'text-red-400' }
  }

  let score = 0
  if (password.length >= 8) score += 1
  if (/[A-Z]/.test(password)) score += 1
  if (/[0-9]/.test(password)) score += 1
  if (/[^a-zA-Z0-9]/.test(password)) score += 1

  const levels = [
    { score: 0, label: 'Too weak', color: 'text-red-400' },
    { score: 1, label: 'Weak', color: 'text-red-400' },
    { score: 2, label: 'Fair', color: 'text-orange-400' },
    { score: 3, label: 'Good', color: 'text-yellow-500' },
    { score: 4, label: 'Strong', color: 'text-green-500' },
  ]

  return levels[score]
}

/**
 * Returns the Tailwind bg color class for each strength segment.
 */
export function getSegmentColor(score) {
  if (score <= 1) return 'bg-red-400'
  if (score === 2) return 'bg-orange-400'
  if (score === 3) return 'bg-yellow-400'
  return 'bg-green-500'
}
