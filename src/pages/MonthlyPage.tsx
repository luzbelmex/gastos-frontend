import { useEffect, useState } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { getMonth, type MonthlyRecord } from '../api/months'
import MonthlyPageLayout from '../components/MonthlyPageLayout'
import { useNotifications } from '../notifications/useNotifications'

function MonthlyPageContent({
  year,
  monthSlug,
}: {
  year: string
  monthSlug: string
}) {
  const [month, setMonth] = useState<MonthlyRecord>()
  const [error, setError] = useState('')
  const { notify } = useNotifications()

  useEffect(() => {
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
  const refreshAfterSave = async (saved: MonthlyRecord) => {
    setMonth(saved)
    try {
      setMonth(await getMonth(year, monthSlug))
    } catch {
      notify(
        'info',
        'Los cambios se guardaron, pero no se pudo volver a consultar el mes.'
      )
    }
  }

  return <MonthlyPageLayout month={month} onSaved={refreshAfterSave} />
}

function MonthlyPage() {
  const { year, month: monthSlug } = useParams()
  if (!year || !monthSlug) return null
  return (
    <MonthlyPageContent
      key={`${year}/${monthSlug}`}
      year={year}
      monthSlug={monthSlug}
    />
  )
}

export default MonthlyPage
