import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { getErrorMessage } from '../api/types'
import { authService } from '../api/authService'
import { useAuthFeedback, usePendingAction } from '../hooks'
import { loginSchema, type LoginFormValues } from '../schemas'
import { focusFirstInvalid } from '../utils'
import { FormAlert, type FormResult } from './FormAlert'
import { FormTextField, PasswordField } from './FormField'
import { SubmitButton } from './SubmitButton'
import css from '../styles/AuthForm.module.css'

const FORM_ID = 'login'

export function LoginForm() {
  const [result, setResult] = useState<FormResult | null>(null)
  const { notifySuccess, notifyError } = useAuthFeedback()
  const { isPending, run } = usePendingAction()
  const { control, handleSubmit, resetField } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onTouched',
    shouldFocusError: false,
  })

  const onSubmit = (values: LoginFormValues) =>
    run(async () => {
      setResult(null)
      try {
        const { message } = await authService.login(values)
        setResult({ type: 'success', message })
        notifySuccess(message)
        resetField('password')
      } catch (error) {
        const message = getErrorMessage(error)
        setResult({ type: 'error', message })
        notifyError(message)
      }
    })

  return (
    <form
      className={css.form}
      noValidate
      aria-label="Sign in"
      onSubmit={handleSubmit(onSubmit, (errors) => focusFirstInvalid(errors, ['email', 'password'], FORM_ID))}
    >
      {result && <FormAlert result={result} onClose={() => setResult(null)} />}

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
        autoComplete="current-password"
        placeholder="Enter your password"
        isDisabled={isPending}
      />

      <SubmitButton caption="Sign in" loadingCaption="Signing in..." isLoading={isPending} />
    </form>
  )
}
