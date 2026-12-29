import { createContext } from 'react'

export type NotificationVariant = 'success' | 'danger' | 'info'

export type Notification = {
  id: number
  variant: NotificationVariant
  message: string
}

export type NotificationsContextValue = {
  notifications: Notification[]
  notify: (variant: NotificationVariant, message: string) => void
  dismiss: (id: number) => void
}

export const NotificationsContext = createContext<
  NotificationsContextValue | undefined
>(undefined)
