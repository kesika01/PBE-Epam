import { z } from 'zod'

export interface PasswordRule {
  id: string
  label: string
  message: string
  test: (value: string) => boolean
}

export const PASSWORD_RULES: PasswordRule[] = [
  { id: 'length', label: 'At least 8 characters', message: 'Password must be at least 8 characters', test: (v) => v.length >= 8 },
  { id: 'upper', label: 'One uppercase letter', message: 'Password must include an uppercase letter', test: (v) => /[A-Z]/.test(v) },
  { id: 'lower', label: 'One lowercase letter', message: 'Password must include a lowercase letter', test: (v) => /[a-z]/.test(v) },
  { id: 'number', label: 'One number', message: 'Password must include a number', test: (v) => /\d/.test(v) },
  { id: 'special', label: 'One special character', message: 'Password must include a special character', test: (v) => /[^A-Za-z0-9\s]/.test(v) },
]

const PASSWORD_MAX_LENGTH = 64

const emailField = z
  .string()
  .trim()
  .min(1, 'Email address is required')
  .pipe(z.email('Enter a valid email address'))

const nameField = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .min(2, `${label} must be at least 2 characters`)
    .max(50, `${label} must be 50 characters or fewer`)
    .regex(/^[\p{L}][\p{L}\s'.-]*$/u, `${label} can only contain letters, spaces, hyphens and apostrophes`)

const newPasswordField = z
  .string()
  .min(1, 'Password is required')
  .max(PASSWORD_MAX_LENGTH, `Password must be ${PASSWORD_MAX_LENGTH} characters or fewer`)
  .superRefine((value, ctx) => {
    PASSWORD_RULES.filter((rule) => !rule.test(value)).forEach((rule) => ctx.addIssue({ code: 'custom', message: rule.message }))
  })

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Password is required'),
})

export const registerSchema = z
  .object({
    firstName: nameField('First name'),
    lastName: nameField('Last name'),
    email: emailField,
    password: newPasswordField,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => !data.confirmPassword || data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>
