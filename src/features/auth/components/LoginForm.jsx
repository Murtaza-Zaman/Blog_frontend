'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, AlertTriangle } from 'lucide-react'
import { useLogin } from '../hooks/useLogin'
import AuthInput from './AuthInput'
import AuthButton from './AuthButton'
import Link from 'next/link'

const fieldVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
}

const containerVariants = {
  animate: { transition: { staggerChildren: 0.07 } },
}

export default function LoginForm() {
  const { form, handleSubmit, isLoading, serverError } = useLogin()
  const { register, formState: { errors } } = form

  const [showPassword, setShowPassword] = useState(false)
  const [shakeKey, setShakeKey] = useState(0)

  const onSubmit = async (e) => {
    e.preventDefault()
    await handleSubmit(e)
    if (Object.keys(errors).length > 0 || serverError) {
      setShakeKey((k) => k + 1)
    }
  }

  return (
    <motion.form
      key={shakeKey}
      role="form"
      aria-label="Sign in form"
      onSubmit={onSubmit}
      animate={shakeKey > 0 ? { x: [0, -8, 8, -6, 6, 0] } : {}}
      transition={{ duration: 0.4 }}
      className="space-y-4"
      noValidate
    >
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="space-y-4"
      >
        {/* Email */}
        <motion.div variants={fieldVariants}>
          <AuthInput
            label="Email address"
            name="email"
            type="email"
            placeholder="you@example.com"
            register={register}
            error={errors.email?.message}
          />
        </motion.div>

        {/* Password */}
        <motion.div variants={fieldVariants}>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="password" className="block text-sm font-medium text-[#999999]">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-[#ffd119] hover:text-[#ffe066] transition-colors focus-visible:outline-none"
              >
                Forgot password?
              </Link>
            </div>
            <AuthInput
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              register={register}
              error={errors.password?.message}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-[#555555] hover:text-[#999999] focus-visible:outline-none rounded p-0.5 cursor-pointer transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />
          </div>
        </motion.div>

        {/* Remember me */}
        <motion.div variants={fieldVariants} className="flex items-center gap-2.5">
          <input
            id="rememberMe"
            type="checkbox"
            {...register('rememberMe')}
            className="h-4 w-4 rounded-sm border-[#333333] bg-[#191919] accent-[#ffd119] cursor-pointer"
          />
          <label
            htmlFor="rememberMe"
            className="text-sm text-[#666666] cursor-pointer select-none"
          >
            Keep me signed in
          </label>
        </motion.div>
      </motion.div>

      {/* Server error */}
      <AnimatePresence>
        {serverError && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-2 rounded-sm bg-red-950/40 border border-red-900/60 px-3.5 py-2.5 text-sm text-red-400"
            role="alert"
          >
            <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthButton
        label="Sign in"
        loadingLabel="Signing in…"
        isLoading={isLoading}
      />
    </motion.form>
  )
}
