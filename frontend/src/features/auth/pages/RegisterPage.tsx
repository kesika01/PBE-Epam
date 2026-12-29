import { LinkButton, Text } from '@epam/uui'
import { AuthLayout } from '../components/AuthLayout'
import { RegisterForm } from '../components/RegisterForm'

export function RegisterPage() {
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join AttendX to schedule meetings and track participation."
      footer={
        <>
          <Text size="36" color="secondary">Already have an account?</Text>
          <LinkButton caption="Sign in" link={{ pathname: '/login' }} size="36" />
        </>
      }
    >
      <RegisterForm />
    </AuthLayout>
  )
}
