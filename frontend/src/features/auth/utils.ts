import type { FieldErrors, FieldValues } from 'react-hook-form'

/** Moves keyboard focus to the first invalid input; inputs must have id `${idPrefix}-${fieldName}`. */
export function focusFirstInvalid<T extends FieldValues>(errors: FieldErrors<T>, fieldOrder: (keyof T & string)[], idPrefix: string) {
  const firstInvalid = fieldOrder.find((name) => errors[name])
  if (!firstInvalid) return
  // Defer so inputs re-enabled by the pending state can take focus.
  setTimeout(() => document.getElementById(`${idPrefix}-${firstInvalid}`)?.focus(), 0)
}
