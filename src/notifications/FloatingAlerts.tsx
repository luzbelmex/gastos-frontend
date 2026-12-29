import { useEffect } from 'react'
import { Alert } from 'react-bootstrap'
import { useNotifications } from './useNotifications'

function TimedAlert({
  id,
  variant,
  message,
}: {
  id: number
  variant: 'success' | 'danger' | 'info'
  message: string
}) {
  const { dismiss } = useNotifications()

  useEffect(() => {
    const timer = window.setTimeout(() => dismiss(id), 5000)
    return () => window.clearTimeout(timer)
  }, [dismiss, id])

  return (
    <Alert
      variant={variant}
      dismissible
      onClose={() => dismiss(id)}
      className="mb-2 shadow"
    >
      {message}
    </Alert>
  )
}

export function FloatingAlerts() {
  const { notifications } = useNotifications()
  return (
    <aside
      className="app-floating-alerts"
      aria-live="polite"
      aria-atomic="false"
    >
      {notifications.map((notification) => (
        <TimedAlert key={notification.id} {...notification} />
      ))}
    </aside>
  )
}
