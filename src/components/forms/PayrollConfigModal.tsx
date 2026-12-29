import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
import {
  createPaycheck,
  updatePaycheck,
  type MonthlyRecord,
  type PaycheckSummary,
} from '../../api/months'
import { getApiErrorMessage } from '../../api/errors'
import { useNotifications } from '../../notifications/useNotifications'
import AppModal from './AppModal'

type PayrollConfigModalProps = {
  show: boolean
  month: MonthlyRecord
  paycheck?: PaycheckSummary
  onHide: () => void
  onSaved: (month: MonthlyRecord) => Promise<void>
}

function PayrollConfigModal({
  show,
  month,
  paycheck,
  onHide,
  onSaved,
}: PayrollConfigModalProps) {
  const [amount, setAmount] = useState(String(paycheck?.amount ?? 0))
  const [payday, setPayday] = useState(
    paycheck?.payday ??
      `${month.year}-${String(month.month).padStart(2, '0')}-01`
  )
  const [validated, setValidated] = useState(false)
  const [saving, setSaving] = useState(false)
  const { notify } = useNotifications()
  const monthPrefix = `${month.year}-${String(month.month).padStart(2, '0')}`

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      setValidated(true)
      return
    }
    setSaving(true)
    try {
      const input = { amount: Number(amount), payday }
      const saved = paycheck
        ? await updatePaycheck(month, paycheck.id, input)
        : await createPaycheck(month, input)
      await onSaved(saved)
      notify('success', 'Pago de nómina guardado correctamente.')
      onHide()
    } catch (error) {
      notify(
        'danger',
        getApiErrorMessage(error, 'No fue posible guardar la configuración.')
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppModal
      show={show}
      onHide={() => {
        if (!saving) onHide()
      }}
      title={paycheck ? 'Editar pago de nómina' : 'Agregar pago de nómina'}
    >
      <Form noValidate validated={validated} onSubmit={submit}>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="payroll-amount">
            <Form.Label>Importe del pago</Form.Label>
            <Form.Control
              required
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              Indica un importe igual o mayor a cero.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="payroll-payday">
            <Form.Label>Fecha de pago</Form.Label>
            <Form.Control
              type="date"
              value={payday}
              onChange={(event) => setPayday(event.target.value)}
              min={`${monthPrefix}-01`}
              max={`${monthPrefix}-${new Date(month.year, month.month, 0).getDate()}`}
            />
            <Form.Text className="text-muted">
              Debe corresponder a {month.title}.
            </Form.Text>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar pago'}
          </Button>
        </Modal.Footer>
      </Form>
    </AppModal>
  )
}

export default PayrollConfigModal
