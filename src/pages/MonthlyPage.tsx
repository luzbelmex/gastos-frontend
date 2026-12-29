import { useEffect, useState } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { getMonth, type MonthlyRecord } from '../api/months'
import MonthlyPageLayout from '../components/MonthlyPageLayout'

function MonthlyPage() {
  const { year, month: monthSlug } = useParams()
  const [month, setMonth] = useState<MonthlyRecord>()
  const [error, setError] = useState('')

  useEffect(() => {
    if (!year || !monthSlug) return
    let active = true
    Promise.resolve().then(() => {
      if (!active) return
      setMonth(undefined)
      setError('')
      getMonth(year, monthSlug)
        .then((record) => {
          if (active) setMonth(record)
        })
        .catch(() => {
          if (active) {
            setError(
              'No fue posible cargar este mes. Verifica la sesión y la API key.'
            )
          }
        })
    })
    return () => {
      active = false
    }
  }, [year, monthSlug])

  if (error) return <Alert variant="danger">{error}</Alert>
  if (!month) {
    return (
      <div className="py-5 text-center">
        <Spinner animation="border" />{' '}
        <span className="ms-2">Cargando mes…</span>
      </div>
    )
  }
  return <MonthlyPageLayout month={month} onSaved={setMonth} />
}

export default MonthlyPage
