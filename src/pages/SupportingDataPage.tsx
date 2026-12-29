import { Alert, Button, Card, Spinner, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import {
  getSupportingData,
  type SupportingData,
  type SupportingRow,
} from '../api/months'
import { useCallback, useEffect, useState } from 'react'
import SupportingRowModal from '../components/forms/SupportingRowModal'
import { formatAmount } from '../utils/amount.ts'
import { formatDisplayDate } from '../utils/date.ts'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenToSquare, faTrashCan } from '@fortawesome/free-solid-svg-icons'

type SupportingDataKey = keyof Pick<
  SupportingData,
  'paymentPlans' | 'annualPayments' | 'cardControl'
>

type SupportingDataPageProps = {
  title: string
  description: string
  dataKey: SupportingDataKey
}

const addLabels: Record<SupportingDataKey, string> = {
  paymentPlans: 'pago mensual',
  annualPayments: 'pago anual',
  cardControl: 'tarjeta',
}

function displayValue(column: string, value: unknown) {
  if (value === null || value === undefined || value === '') return '—'
  if (column === 'Importe' && typeof value === 'number')
    return formatAmount(value)
  if (column === 'Fecha' && typeof value === 'string')
    return formatDisplayDate(value)
  return String(value)
}

function SupportingTable({ rows }: { rows: SupportingRow[] }) {
  const columns = [
    ...new Set(rows.flatMap(({ values }) => Object.keys(values))),
  ]

  if (!rows.length) {
    return (
      <Alert variant="info" className="mb-0">
        Sin registros todavía.
      </Alert>
    )
  }

  return (
    <div className="table-responsive">
      <Table hover className="app-monthly-table mb-0">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
            <th>Opciones</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ values }, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td key={column}>{displayValue(column, values[column])}</td>
              ))}
              <td>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline-primary">
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </Button>
                  <Button size="sm" variant="outline-danger">
                    <FontAwesomeIcon icon={faTrashCan} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

function SupportingDataPage({
  title,
  description,
  dataKey,
}: SupportingDataPageProps) {
  const [rows, setRows] = useState<SupportingRow[]>()
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const addLabel = addLabels[dataKey]

  const loadRows = useCallback(
    () =>
      getSupportingData()
        .then((data) => setRows(data[dataKey]))
        .catch(() =>
          setError(
            'No se pudieron cargar los datos. Confirma que el backend está disponible y la sesión está vigente.'
          )
        ),
    [dataKey]
  )

  useEffect(() => {
    loadRows()
  }, [loadRows])

  return (
    <article className="mx-auto max-w-4xl space-y-4">
      <header className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p className="app-accent mb-1 text-sm font-semibold uppercase">
            Planeación financiera
          </p>
          <h1 className="app-heading mb-1 text-3xl font-semibold">{title}</h1>
          <p className="app-muted mb-0">{description}</p>
        </div>
        <div className="d-flex gap-2">
          <Button onClick={() => setShowForm(true)}>Agregar {addLabel}</Button>
          <Link to="/" className="app-secondary-button rounded px-3 py-2">
            Volver al dashboard
          </Link>
        </div>
      </header>
      <Card className="app-card shadow-sm">
        <Card.Body className="p-4">
          {error ? (
            <Alert variant="danger" className="mb-0">
              {error}
            </Alert>
          ) : rows ? (
            <SupportingTable rows={rows} />
          ) : (
            <div className="py-5 text-center">
              <Spinner animation="border" />
              <span className="ms-2">Cargando datos…</span>
            </div>
          )}
        </Card.Body>
      </Card>
      <SupportingRowModal
        show={showForm}
        section={dataKey}
        title={addLabel}
        onHide={() => setShowForm(false)}
        onSaved={loadRows}
      />
    </article>
  )
}

export default SupportingDataPage
