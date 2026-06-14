'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { loginSchema } from '../schemas/loginSchema'
import { login } from '../services/authService'

export function useLogin() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [serverError, setServerError] = useState(null)

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  })

  const handleSubmit = form.handleSubmit(async (data) => {
    setIsLoading(true)
    setServerError(null)
    try {
      const result = await login(data)
      if (result.success) {
        toast.success('Welcome back! Redirecting…')
        router.push('/dashboard')
      } else {
        setServerError(result.message || 'Login failed. Please try again.')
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
