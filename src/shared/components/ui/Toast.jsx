'use client'

import { Toaster } from 'sonner'

/**
 * Toast wrapper — styled to match the site's dark design system.
 */
export default function Toast() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          background: '#191919',
          border: '1px solid #262626',
          color: '#ffffff',
          fontFamily: 'var(--font-geist-sans, system-ui, sans-serif)',
          fontSize: '14px',
          borderRadius: '4px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
        },
        success: {
          style: {
            borderLeft: '3px solid #ffd119',
          },
        },
        error: {
          style: {
            borderLeft: '3px solid #ef4444',
          },
        },
      }}
    />
  )
}
