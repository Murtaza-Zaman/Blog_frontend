'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import RegisterForm from '../components/RegisterForm'
// import SocialAuthButton from '../components/SocialAuthButton'
import AuthDivider from '../components/AuthDivider'

const viewVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function RegisterView() {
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
          Join the community
          <span className="inline-block w-5 h-px bg-[#ffd119]" aria-hidden="true" />
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white leading-tight">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-[#666666]">
          Join thousands of writers and readers on FutureTech.
        </p>
      </div>


      <div className="mt-4">
        <RegisterForm />
      </div>

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-[#666666]">
        Already have an account?{' '}
        <Link
          href="/login"
          className="text-[#ffd119] font-medium hover:text-[#ffe066] transition-colors focus-visible:outline-none"
        >
          Sign in <span aria-hidden="true">↗</span>
        </Link>
      </p>
    </motion.div>
  )
}
