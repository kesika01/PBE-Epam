import { ErrorAlert, SuccessAlert, Text } from '@epam/uui'

export interface FormResult {
  type: 'success' | 'error'
  message: string
  action?: { name: string; action: () => void }
}

interface FormAlertProps {
  result: FormResult
  onClose: () => void
}

export function FormAlert({ result, onClose }: FormAlertProps) {
  const Alert = result.type === 'success' ? SuccessAlert : ErrorAlert

  return (
    <Alert
      size="36"
      onClose={onClose}
      actions={result.action ? [result.action] : undefined}
      rawProps={{ role: result.type === 'error' ? 'alert' : 'status' }}
    >
      <Text size="36">{result.message}</Text>
    </Alert>
  )
}
