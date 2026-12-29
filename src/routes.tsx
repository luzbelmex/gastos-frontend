import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import MonthlyPage from './pages/MonthlyPage'
import NotFoundPage from './pages/NotFoundPage'
import SupportingDataPage from './pages/SupportingDataPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/mes/:year/:month" element={<MonthlyPage />} />
        <Route
          path="/pagos-mensuales"
          element={
            <SupportingDataPage
              title="Pagos mensuales"
              description="Pagos y compromisos mensuales de tu cuenta."
              dataKey="paymentPlans"
            />
          }
        />
        <Route
          path="/pagos-anuales"
          element={
            <SupportingDataPage
              title="Pagos anuales"
              description="Suscripciones y pagos anuales de tu cuenta."
              dataKey="annualPayments"
            />
          }
        />
        <Route
          path="/control-tarjetas"
          element={
            <SupportingDataPage
              title="Control de tarjetas"
              description="Información de control de tus tarjetas."
              dataKey="cardControl"
            />
          }
        />
        <Route path="/:legacy" element={<LegacyMonthRedirect />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

function LegacyMonthRedirect() {
  const { legacy } = useParams()
  const match = legacy?.match(
    /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)-(20\d{2})$/
  )
  return match ? (
    <Navigate to={`/mes/${match[2]}/${match[1]}`} replace />
  ) : (
    <Navigate to="/not-found" replace />
  )
}
