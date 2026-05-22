// hooks/useFormState.ts
'use client'

import { useState } from 'react'

interface FieldErrors {
  name?: string
  email?: string
  general?: string
}

export function useFormState() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [type, setType] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [success, setSuccess] = useState(false)
  const [pending, setPending] = useState(false)

  const validate = (): boolean => {
    const newErrors: FieldErrors = {}
    if (!name.trim()) newErrors.name = 'Name is required'
    if (!email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Enter a valid email'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const reset = () => {
    setName('')
    setEmail('')
    setType('')
    setMessage('')
    setErrors({})
    setSuccess(false)
    setPending(false)
  }

  return {
    fields: { name, email, type, message },
    setters: { setName, setEmail, setType, setMessage },
    errors,
    setErrors,
    success,
    setSuccess,
    pending,
    setPending,
    validate,
    reset,
  }
}
