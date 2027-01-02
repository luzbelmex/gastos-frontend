import { useState } from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import {
  updateMonth,
  type MonthlyRecord,
  type PaycheckSummary,
} from '../api/months'
import { getApiErrorMessage } from '../api/errors'
import { useNotifications } from '../notifications/useNotifications'
import { formatDisplayDate } from '../utils/date'
import MonthlyTable from './MonthlyTable'
import MovementModal from './forms/MovementModal'
import PayrollConfigModal from './forms/PayrollConfigModal'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faMoneyBillWave,
  faPenToSquare,
  faPlus,
  faTrashCan,
} from '@fortawesome/free-solid-svg-icons'

type MonthlyPageLayoutProps = {
  month: MonthlyRecord
  onSaved: (month: MonthlyRecord) => Promise<void>
}

function MonthlyPageLayout({ month, onSaved }: MonthlyPageLayoutProps) {
  const paychecks = month.paychecks ?? []
  const [showMovementForm, setShowMovementForm] = useState(false)
  const [savingPaid, setSavingPaid] = useState(false)
  const { notify } = useNotifications()
  const [editingMovementIndex, setEditingMovementIndex] = useState<
    number | undefined
  >()
  const [showPayrollConfig, setShowPayrollConfig] = useState(false)
  const [editingPaycheck, setEditingPaycheck] = useState<
    PaycheckSummary | undefined
  >()
  const formatMoney = (value: number) =>
    value.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })

  const changePaid = async (index: number, pagado: boolean) => {
    setSavingPaid(true)
    try {
      const saved = await updateMonth({
        ...month,
        entries: month.entries.map((entry, entryIndex) =>
          entryIndex === index ? { ...entry, pagado } : entry
        ),
      })
      await onSaved(saved)
    } catch (error) {
      notify(
        'danger',
        getApiErrorMessage(
          error,
          'No fue posible actualizar el estado de pago.'
        )
      )
    } finally {
      setSavingPaid(false)
    }
  }
  return (
    <article className="mx-auto max-w-6xl space-y-4">
      <header className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p className="app-accent mb-1 text-sm font-semibold uppercase">
            Control de gastos
          </p>
          <h1 className="app-heading mb-0 text-3xl font-semibold">
            {month.title}
          </h1>
        </div>
        <div className="d-flex gap-2">
          <Button
            disabled={savingPaid}
            onClick={() => setShowMovementForm(true)}
          >
            <FontAwesomeIcon icon={faPlus} /> Agregar movimiento
          </Button>
          <Button
            variant="success"
            onClick={() => {
              setEditingPaycheck(undefined)
              setShowPayrollConfig(true)
            }}
          >
            <FontAwesomeIcon icon={faMoneyBillWave} /> Agregar sueldo
          </Button>
          <Link to="/" className="app-secondary-button rounded px-3 py-2">
            Volver al dashboard
          </Link>
        </div>
      </header>
      <div className="app-monthly-workspace">
        <div className="space-y-4">
          <Card className="app-card shadow-sm">
            <Card.Body className="p-4">
              <MonthlyTable
                title={`Movimientos de ${month.title}`}
                items={month.entries}
                sections={month.sections}
                savingPaid={savingPaid}
                onPaidChange={changePaid}
                onEdit={(index) => {
                  setEditingMovementIndex(index)
                  setShowMovementForm(true)
                }}
              />
            </Card.Body>
          </Card>
        </div>
        <aside aria-label="Pagos de nómina">
          <Card className="app-card app-payroll-panel shadow-sm">
            <Card.Body className="p-3">
              <h2 className="app-heading mb-3 text-lg font-semibold">
                Pagos de nómina
              </h2>
              {paychecks.length === 0 ? (
                <p className="app-muted mb-0">No hay pagos configurados.</p>
              ) : (
                <div className="app-paycheck-list">
                  {paychecks.map((paycheck) => (
                    <section
                      className="app-paycheck-card"
                      key={paycheck.id}
                      aria-label={`Pago de nómina del ${paycheck.payday}`}
                    >
                      <div className="d-flex align-items-center justify-content-between gap-2">
                        <div>
                          <strong>{formatDisplayDate(paycheck.payday)}</strong>
                          <span className="app-muted d-block small">
                            {formatDisplayDate(paycheck.cycleStart)} a{' '}
                            {formatDisplayDate(paycheck.cycleEnd)}
                          </span>
                        </div>
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline-primary"
                            onClick={() => {
                              setEditingPaycheck(paycheck)
                              setShowPayrollConfig(true)
                            }}
                          >
                            <FontAwesomeIcon icon={faPenToSquare} />
                          </Button>
                          <Button size="sm" variant="outline-danger">
                            <FontAwesomeIcon icon={faTrashCan} />
                          </Button>
                        </div>
                      </div>
                      <dl className="app-summary-grid mb-0 mt-2 small">
                        <dt>Salario</dt>
                        <dd>{formatMoney(paycheck.amount)}</dd>
                        <dt>Total de movimientos</dt>
                        <dd>
                          {formatMoney(paycheck.amount - paycheck.remaining)}
                        </dd>
                        <dt>Por pagar</dt>
                        <dd>{formatMoney(paycheck.totalDue)}</dd>
                        <dt>Sobra</dt>
                        <dd>{formatMoney(paycheck.remaining)}</dd>
                      </dl>
                      {!paycheck.hasNextPayday && (
                        <span className="app-muted mt-2 d-block small">
                          Ciclo estimado de 14 días
                        </span>
                      )}
                    </section>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </aside>
      </div>
      {showMovementForm && (
        <MovementModal
          show
          month={month}
          editingIndex={editingMovementIndex}
          onHide={() => {
            setShowMovementForm(false)
            setEditingMovementIndex(undefined)
          }}
          onSaved={onSaved}
        />
      )}
      {showPayrollConfig && (
        <PayrollConfigModal
          show
          month={month}
          paycheck={editingPaycheck}
          onHide={() => setShowPayrollConfig(false)}
          onSaved={onSaved}
        />
      )}
    </article>
  )
}

export default MonthlyPageLayout
