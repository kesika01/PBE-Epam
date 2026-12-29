import type { SVGProps } from 'react'
import { Button } from '@epam/uui'
import css from '../styles/SubmitButton.module.css'

function SpinnerIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${css.spinner} ${className ?? ''}`} {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

interface SubmitButtonProps {
  caption: string
  loadingCaption: string
  isLoading: boolean
}

export function SubmitButton({ caption, loadingCaption, isLoading }: SubmitButtonProps) {
  return (
    <Button
      caption={isLoading ? loadingCaption : caption}
      icon={isLoading ? SpinnerIcon : undefined}
      color="primary"
      size="48"
      isDisabled={isLoading}
      cx={css.fullWidth}
      rawProps={{ type: 'submit', tabIndex: 0, disabled: isLoading, 'aria-busy': isLoading }}
    />
  )
}
