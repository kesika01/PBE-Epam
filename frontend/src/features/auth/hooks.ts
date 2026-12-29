import { createElement, useCallback, useRef, useState } from 'react'
import { useUuiContext } from '@epam/uui-core'
import { ErrorNotification, SuccessNotification, Text } from '@epam/uui'

const NOTIFICATION_PARAMS = { position: 'top-right', duration: 5 } as const

/** Shows UUI snackbar notifications for authentication outcomes. */
export function useAuthFeedback() {
  const { uuiNotifications } = useUuiContext()

  const show = useCallback(
    (Notification: typeof SuccessNotification, message: string) => {
      uuiNotifications
        .show(
          (props) => createElement(Notification, { ...props, key: message }, createElement(Text, { size: '36' }, message)),
          NOTIFICATION_PARAMS,
        )
        .catch(() => {}) // rejected when the user dismisses the notification
    },
    [uuiNotifications],
  )

  return {
    notifySuccess: useCallback((message: string) => show(SuccessNotification, message), [show]),
    notifyError: useCallback((message: string) => show(ErrorNotification, message), [show]),
  }
}

/** Runs an async action at most once at a time and exposes whether it is in flight. */
export function usePendingAction() {
  const [isPending, setIsPending] = useState(false)
  const inFlight = useRef(false)

  const run = async (action: () => Promise<void>) => {
    if (inFlight.current) return
    inFlight.current = true
    setIsPending(true)
    try {
      await action()
    } finally {
      inFlight.current = false
      setIsPending(false)
    }
  }

  return { isPending, run }
}
