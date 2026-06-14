'use client'

import { motion } from 'framer-motion'

const benefits = [
  'Publish to thousands of readers instantly',
  'Beautiful reading experience, zero distractions',
  'Own your content, always',
]

const containerVariants = {
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } },
}

const itemVariants = {
  initial: { opacity: 0, x: -16 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

/**
 * Left panel — restyled to match the site's dark design system.
 * Uses the same #141414 / #191919 / #262626 / #ffd119 tokens.
 */
export default function AuthLeftPanel() {
  return (
    <div className="relative hidden lg:flex lg:w-[40%] flex-col justify-between h-screen overflow-hidden border-r border-[#262626]">
      {/* Animated dark gradient background */}
      <div className="absolute inset-0 auth-gradient-mesh" aria-hidden="true" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col h-full p-10">
        {/* Logo — matching navbar "My Blog" style */}
        <div className="flex items-center gap-2.5">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path
              d="M21 3C21 3 19 8 14 10C9 12 4 10 4 10C4 10 6 18 14 20C20 21.5 24 16 24 16L25 25H20C20 25 15 22 10 18C5 14 4 8 4 8"
              stroke="#ffd119"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18 6C18 6 16 10 12 12"
              stroke="#ffd119"
              strokeOpacity="0.5"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-white text-lg font-semibold tracking-tight">
            My Blog
          </span>
        </div>

        {/* Central quote */}
        <div className="flex-1 flex flex-col justify-center">
          {/* Eyebrow label — matches site's label style */}
          <p className="text-[#666666] text-xs tracking-widest uppercase mb-5 flex items-center gap-2">
            <span className="inline-block w-5 h-px bg-[#ffd119]" aria-hidden="true" />
            Your Journey to Tomorrow Begins Here
          </p>

          <blockquote>
            <p className="text-white text-3xl xl:text-4xl font-bold leading-tight tracking-tight">
              Write without fear.<br />
              Edit without mercy.
            </p>
            <footer className="mt-3 text-[#666666] text-sm">
              — William Faulkner
            </footer>
          </blockquote>

          {/* Benefit bullets */}
          <motion.ul
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="mt-10 space-y-4"
            role="list"
          >
            {benefits.map((benefit, i) => (
              <motion.li
                key={i}
                variants={itemVariants}
                className="flex items-start gap-3 text-[#666666] text-sm"
              >
                <span className="text-[#ffd119] mt-0.5 shrink-0 text-base leading-none" aria-hidden="true">
                  ↗
                </span>
                <span>{benefit}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Stats row — matches homepage stat blocks */}
        <div className="mt-auto border-t border-[#262626] grid grid-cols-3">
          <div className="border-r border-[#262626] px-4 py-5">
            <p className="text-xl font-bold text-white">
              300<span className="text-[#ffd119]">+</span>
            </p>
            <p className="text-xs text-[#666666] mt-0.5">Resources</p>
          </div>
          <div className="border-r border-[#262626] px-4 py-5">
            <p className="text-xl font-bold text-white">
              12k<span className="text-[#ffd119]">+</span>
            </p>
            <p className="text-xs text-[#666666] mt-0.5">Downloads</p>
          </div>
          <div className="px-4 py-5">
            <p className="text-xl font-bold text-white">
              10k<span className="text-[#ffd119]">+</span>
            </p>
            <p className="text-xs text-[#666666] mt-0.5">Active Users</p>
          </div>
        </div>
      </div>
    </div>
  )
}
