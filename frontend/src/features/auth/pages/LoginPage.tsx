import { LinkButton, Text } from '@epam/uui'
import { AuthLayout } from '../components/AuthLayout'
import { LoginForm } from '../components/LoginForm'

export function LoginPage() {
  return (
    <AuthLayout
      title="Sign in to AttendX"
      subtitle="Use your work email to manage meetings and attendance."
      footer={
        <>
          <Text size="36" color="secondary">Don't have an account?</Text>
          <LinkButton caption="Create account" link={{ pathname: '/register' }} size="36" />
        </>
      }
    >
      <LoginForm />
    </AuthLayout>
  )
}
