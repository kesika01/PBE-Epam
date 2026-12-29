import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { ApiError, getErrorMessage } from '../api/types'
import { authService } from '../api/authService'
import { useAuthFeedback, usePendingAction } from '../hooks'
import { registerSchema, type RegisterFormValues } from '../schemas'
import { focusFirstInvalid } from '../utils'
import { FormAlert, type FormResult } from './FormAlert'
import { FormTextField, PasswordField } from './FormField'
import { PasswordStrength } from './PasswordStrength'
import { SubmitButton } from './SubmitButton'
import css from '../styles/AuthForm.module.css'

const FORM_ID = 'register'
const FIELD_ORDER: (keyof RegisterFormValues)[] = ['firstName', 'lastName', 'email', 'password', 'confirmPassword']
const EMPTY_VALUES: RegisterFormValues = { firstName: '', lastName: '', email: '', password: '', confirmPassword: '' }

export function RegisterForm() {
  const navigate = useNavigate()
  const [result, setResult] = useState<FormResult | null>(null)
  const { notifySuccess, notifyError } = useAuthFeedback()
  const { isPending, run } = usePendingAction()
  const { control, handleSubmit, reset, setError, trigger, getFieldState } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onTouched',
    shouldFocusError: false,
  })
  const password = useWatch({ control, name: 'password' })

  const onSubmit = ({ confirmPassword: _confirmPassword, ...request }: RegisterFormValues) =>
    run(async () => {
      setResult(null)
      try {
        const { message } = await authService.register(request)
        setResult({ type: 'success', message, action: { name: 'Go to sign in', action: () => navigate('/login') } })
        notifySuccess(message)
        reset(EMPTY_VALUES)
      } catch (error) {
        const message = getErrorMessage(error)
        setResult({ type: 'error', message })
        notifyError(message)
        if (error instanceof ApiError) {
          const serverErrors = Object.fromEntries(
            FIELD_ORDER.filter((field) => error.fieldErrors[field]).map((field) => [field, { type: 'server', message: error.fieldErrors[field] }]),
          )
          Object.entries(serverErrors).forEach(([field, fieldError]) => setError(field as keyof RegisterFormValues, fieldError))
          focusFirstInvalid(serverErrors, FIELD_ORDER, FORM_ID)
        }
      }
    })

  const revalidateConfirmation = () => {
    if (getFieldState('confirmPassword').isTouched) void trigger('confirmPassword')
  }

  return (
    <form
      className={css.form}
      noValidate
      aria-label="Create account"
      onSubmit={handleSubmit(onSubmit, (errors) => focusFirstInvalid(errors, FIELD_ORDER, FORM_ID))}
    >
      {result && <FormAlert result={result} onClose={() => setResult(null)} />}

      <div className={css.nameRow}>
        <FormTextField
          control={control}
          name="firstName"
          id={`${FORM_ID}-firstName`}
          label="First name"
          autoComplete="given-name"
          placeholder="Jane"
          isDisabled={isPending}
        />
        <FormTextField
          control={control}
          name="lastName"
          id={`${FORM_ID}-lastName`}
          label="Last name"
          autoComplete="family-name"
          placeholder="Doe"
          isDisabled={isPending}
        />
      </div>
      <FormTextField
        control={control}
        name="email"
        id={`${FORM_ID}-email`}
        label="Email address"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="name@company.com"
        isDisabled={isPending}
      />
      <PasswordField
        control={control}
        name="password"
        id={`${FORM_ID}-password`}
        label="Password"
        autoComplete="new-password"
        placeholder="Create a password"
        isDisabled={isPending}
        onValueChanged={revalidateConfirmation}
      />
      <PasswordStrength value={password} />
      <PasswordField
        control={control}
        name="confirmPassword"
        id={`${FORM_ID}-confirmPassword`}
        label="Confirm password"
        autoComplete="new-password"
        placeholder="Re-enter your password"
        isDisabled={isPending}
      />

      <SubmitButton caption="Create account" loadingCaption="Creating account..." isLoading={isPending} />
    </form>
  )
}
