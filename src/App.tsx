import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainNavigation from './components/MainNavigation.tsx'
import DashboardPage from './pages/DashboardPage.tsx'
import LoginPage from './pages/LoginPage.tsx'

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
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </Container>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
