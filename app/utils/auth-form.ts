import { z } from 'zod'

export const authSignupSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.email('Enter a valid email'),
  password: z.string().min(4, 'Password must be at least 12 characters'), // TODO: increase to 12 when done with dev
})

export const authLoginSchema = z.object({
  email: z.email('Enter a valid email'),
  password: z.string().min(4, 'Password must be at least 12 characters'), // TODO: increase to 12 when done with dev
})
