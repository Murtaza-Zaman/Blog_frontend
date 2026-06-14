'use client'

import { useState, useEffect } from 'react'
import { checkUsername } from '../services/authService'

/**
 * Debounced username availability checker.
 * Returns: { status } where status is 'idle' | 'checking' | 'available' | 'taken'
 */
export function useUsernameCheck(username) {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (!username || username.length < 3) {
      setStatus('idle')
      return
    }

    setStatus('checking')
    const timer = setTimeout(async () => {
      try {
        const result = await checkUsername(username)
        setStatus(result.available ? 'available' : 'taken')
      } catch {
        setStatus('idle')
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [username])

  return { status }
}
