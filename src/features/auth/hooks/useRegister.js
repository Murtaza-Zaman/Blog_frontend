'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { registerSchema } from '../schemas/registerSchema'
import { register } from '../services/authService'

export function useRegister() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [serverError, setServerError] = useState(null)

  const form = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  })

  const handleSubmit = form.handleSubmit(async (data) => {
    setIsLoading(true)
    setServerError(null)
    try {
      const result = await register(data)
      if (result.success) {
        toast.success('Account created! Welcome to Quill 🎉')
        router.push('/onboarding')
      } else {
        setServerError(result.message || 'Registration failed. Please try again.')
      }
    } catch (err) {
      setServerError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  })

  return {
    form,
    handleSubmit,
    isLoading,
    serverError,
  }
}
