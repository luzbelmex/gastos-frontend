import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext.tsx'
import MainNavigation from './components/MainNavigation.tsx'
import { FloatingAlerts } from './notifications/FloatingAlerts.tsx'
import { NotificationsProvider } from './notifications/NotificationsContext.tsx'
import { AppRoutes } from './routes.tsx'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationsProvider>
          <div className="app-shell min-h-screen" data-theme={theme}>
            <MainNavigation
              theme={theme}
              onThemeChange={() =>
                setTheme((currentTheme) =>
                  currentTheme === 'light' ? 'dark' : 'light'
                )
              }
            />
            <main className="pb-12 pt-4 sm:pt-6">
              <Container>
                <AppRoutes />
              </Container>
            </main>
            <FloatingAlerts />
          </div>
        </NotificationsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
