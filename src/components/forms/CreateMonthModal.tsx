import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
import { createMonth, type MonthlyRecord } from '../../api/months'
import { getApiErrorMessage } from '../../api/errors'
import { useNotifications } from '../../notifications/useNotifications'
import AppModal from './AppModal'

const monthNames = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
]

type CreateMonthModalProps = {
  show: boolean
  onHide: () => void
  onCreated: (month: MonthlyRecord) => void
}

function CreateMonthModal({ show, onHide, onCreated }: CreateMonthModalProps) {
  const [year, setYear] = useState(new Date().getFullYear())
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [validated, setValidated] = useState(false)
  const [saving, setSaving] = useState(false)
  const { notify } = useNotifications()

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      setValidated(true)
      return
    }
    setSaving(true)
    try {
      const record = await createMonth({
        year,
        month,
      })
      onCreated(record)
      notify('success', 'Mes creado correctamente.')
      onHide()
    } catch (error) {
      notify(
        'danger',
        getApiErrorMessage(error, 'No fue posible crear el mes.')
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppModal show={show} onHide={onHide} title="Agregar mes">
      <Form noValidate validated={validated} onSubmit={submit}>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="month-year">
            <Form.Label>Año</Form.Label>
            <Form.Control
              type="number"
              min="2000"
              max="2100"
              required
              value={year}
              onChange={(event) => setYear(Number(event.target.value))}
            />
            <Form.Control.Feedback type="invalid">
              Indica un año entre 2000 y 2100.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="month-number">
            <Form.Label>Mes</Form.Label>
            <Form.Select
              required
              value={month}
              onChange={(event) => setMonth(Number(event.target.value))}
            >
              {monthNames.map((name, index) => (
                <option key={name} value={index + 1}>
                  {name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Guardando…' : 'Crear mes'}
          </Button>
        </Modal.Footer>
      </Form>
    </AppModal>
  )
}

export default CreateMonthModal
