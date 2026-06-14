'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import LoginForm from '../components/LoginForm'
import AuthDivider from '../components/AuthDivider'

const viewVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function LoginView() {
  return (
    <motion.div
      variants={viewVariants}
      initial="initial"
      animate="animate"
      className="w-full max-w-md"
    >
      {/* Heading */}
      <div className="mb-6 text-center">
        <p className="text-[#666666] text-xs tracking-widest uppercase mb-3 flex items-center justify-center gap-2">
          <span className="inline-block w-5 h-px bg-[#ffd119]" aria-hidden="true" />
          Welcome back
          <span className="inline-block w-5 h-px bg-[#ffd119]" aria-hidden="true" />
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white leading-tight">
          Sign in to your account
        </h1>
        <p className="mt-2 text-sm text-[#666666]">
          Continue reading and writing on FutureTech.
        </p>
      </div>



      <div className="mt-4">
        <LoginForm />
      </div>

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-[#666666]">
        Don&apos;t have an account?{' '}
        <Link
          href="/register"
          className="text-[#ffd119] font-medium hover:text-[#ffe066] transition-colors focus-visible:outline-none"
        >
          Create one <span aria-hidden="true">↗</span>
        </Link>
      </p>
    </motion.div>
  )
}
