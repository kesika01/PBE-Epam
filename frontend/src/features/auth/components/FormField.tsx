import { useState } from 'react'
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import { LabeledInput, TextInput } from '@epam/uui'
import type { Icon } from '@epam/uui-core'
import ShowIcon from '@epam/assets/icons/action-eye-outline.svg?react'
import HideIcon from '@epam/assets/icons/action-eye_off-outline.svg?react'

export interface FormTextFieldProps<T extends FieldValues> {
  control: Control<T>
  name: Path<T>
  id: string
  label: string
  placeholder?: string
  type?: string
  autoComplete?: string
  inputMode?: 'email' | 'text'
  isDisabled?: boolean
  icon?: Icon
  iconLabel?: string
  onIconClick?: () => void
  onValueChanged?: (value: string) => void
}

export function FormTextField<T extends FieldValues>({
  control,
  name,
  id,
  label,
  isDisabled,
  onValueChanged,
  ...inputProps
}: FormTextFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <LabeledInput
          label={label}
          htmlFor={id}
          isRequired
          isInvalid={fieldState.invalid}
          validationMessage={fieldState.error?.message}
        >
          <TextInput
            {...inputProps}
            id={id}
            name={field.name}
            size="42"
            isRequired
            isDisabled={isDisabled}
            isInvalid={fieldState.invalid}
            iconPosition="right"
            value={field.value ?? ''}
            onBlur={field.onBlur}
            onValueChange={(value) => {
              field.onChange(value ?? '')
              onValueChanged?.(value ?? '')
            }}
          />
        </LabeledInput>
      )}
    />
  )
}

export function EmailField<T extends FieldValues>(
  props: Omit<FormTextFieldProps<T>, 'name' | 'label' | 'type' | 'inputMode' | 'autoComplete' | 'placeholder'>,
) {
  return (
    <FormTextField
      {...props}
      name={'email' as Path<T>}
      label="Email address"
      type="email"
      inputMode="email"
      autoComplete="email"
      placeholder="name@company.com"
    />
  )
}

export function PasswordField<T extends FieldValues>(
  props: Omit<FormTextFieldProps<T>, 'type' | 'icon' | 'iconLabel' | 'onIconClick'>,
) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <FormTextField
      {...props}
      type={isVisible ? 'text' : 'password'}
      icon={isVisible ? HideIcon : ShowIcon}
      iconLabel={isVisible ? 'Hide password' : 'Show password'}
      onIconClick={() => setIsVisible((visible) => !visible)}
    />
  )
}
