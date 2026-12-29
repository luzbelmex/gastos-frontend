import { useCallback, useMemo, useRef, useState } from 'react'
import type { PropsWithChildren } from 'react'
import {
  NotificationsContext,
  type Notification,
  type NotificationVariant,
} from './notificationsTypes'

export function NotificationsProvider({ children }: PropsWithChildren) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const nextId = useRef(0)

  const dismiss = useCallback((id: number) => {
    setNotifications((current) =>
      current.filter((notification) => notification.id !== id)
    )
  }, [])
  const notify = useCallback(
    (variant: NotificationVariant, message: string) => {
      const id = nextId.current++
      setNotifications((current) => [...current, { id, variant, message }])
    },
    []
  )
  const value = useMemo(
    () => ({ notifications, notify, dismiss }),
    [dismiss, notifications, notify]
  )

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  )
}
