'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, CheckCircle2, XCircle, Loader2, AlertTriangle } from 'lucide-react'
import { useRegister } from '../hooks/useRegister'
import { useUsernameCheck } from '../hooks/useUsernameCheck'
import AuthInput from './AuthInput'
import AuthButton from './AuthButton'
import PasswordStrength from './PasswordStrength'
import Link from 'next/link'

const fieldVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
}

const containerVariants = {
  animate: { transition: { staggerChildren: 0.07 } },
}

function UsernameBadge({ status }) {
  if (status === 'idle') return null
  if (status === 'checking') {
    return (
      <span className="flex items-center gap-1 text-xs text-[#555555]">
        <Loader2 size={12} className="animate-spin" aria-hidden="true" />
        Checking…
      </span>
    )
  }
  if (status === 'available') {
    return (
      <span className="flex items-center gap-1 text-xs text-green-400" role="status">
        <CheckCircle2 size={12} aria-hidden="true" />
        Available
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1 text-xs text-red-400" role="status">
      <XCircle size={12} aria-hidden="true" />
      Already taken
    </span>
  )
}

export default function RegisterForm() {
  const { form, handleSubmit, isLoading, serverError } = useRegister()
  const { register, watch, formState: { errors } } = form

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [shakeKey, setShakeKey] = useState(0)

  const watchedUsername = watch('username')
  const watchedPassword = watch('password')
  const { status: usernameStatus } = useUsernameCheck(watchedUsername)

  const onSubmit = async (e) => {
    e.preventDefault()
    await handleSubmit(e)
    if (Object.keys(errors).length > 0 || serverError) {
      setShakeKey((k) => k + 1)
    }
  }

  const eyeButtonClass =
    'text-[#555555] hover:text-[#999999] focus-visible:outline-none rounded p-0.5 cursor-pointer transition-colors'

  return (
    <motion.form
      key={shakeKey}
      role="form"
      aria-label="Create account form"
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
        {/* Full Name */}
        <motion.div variants={fieldVariants}>
          <AuthInput
            label="Full name"
            name="fullName"
            type="text"
            placeholder="Jane Doe"
            register={register}
            error={errors.fullName?.message}
          />
        </motion.div>

        {/* Username */}
        <motion.div variants={fieldVariants}>
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <label htmlFor="username" className="block text-sm font-medium text-[#999999]">
                Username
              </label>
              <UsernameBadge status={usernameStatus} />
            </div>
            <AuthInput
              name="username"
              type="text"
              placeholder="janedoe"
              register={register}
              error={errors.username?.message}
              hint="Letters, numbers, and underscores only"
            />
          </div>
        </motion.div>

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
          <div className="flex flex-col gap-1">
            <AuthInput
              label="Password"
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
                  className={eyeButtonClass}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />
            <PasswordStrength password={watchedPassword} />
          </div>
        </motion.div>

        {/* Confirm Password */}
        <motion.div variants={fieldVariants}>
          <AuthInput
            label="Confirm password"
            name="confirmPassword"
            type={showConfirm ? 'text' : 'password'}
            placeholder="••••••••"
            register={register}
            error={errors.confirmPassword?.message}
            rightElement={
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                className={eyeButtonClass}
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />
        </motion.div>

        {/* Terms checkbox */}
        <motion.div variants={fieldVariants} className="space-y-1">
          <div className="flex items-start gap-2.5">
            <input
              id="terms"
              type="checkbox"
              {...register('terms')}
              className="mt-0.5 h-4 w-4 rounded-sm border-[#333333] bg-[#191919] accent-[#ffd119] cursor-pointer shrink-0"
            />
            <label htmlFor="terms" className="text-sm text-[#666666] leading-relaxed">
              I agree to the{' '}
              <Link
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffd119] hover:text-[#ffe066] transition-colors underline focus-visible:outline-none"
              >
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffd119] hover:text-[#ffe066] transition-colors underline focus-visible:outline-none"
              >
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.terms && (
            <p className="flex items-center gap-1 text-xs text-red-400 ml-6" role="alert">
              <AlertTriangle size={12} aria-hidden="true" />
              {errors.terms.message}
            </p>
          )}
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
        label="Create account"
        loadingLabel="Creating account…"
        isLoading={isLoading}
      />
    </motion.form>
  )
}
