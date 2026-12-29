import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
import {
  addSupportingRow,
  type SupportingRowInput,
  type SupportingSection,
} from '../../api/months'
import { getApiErrorMessage } from '../../api/errors'
import { useNotifications } from '../../notifications/useNotifications'
import AppModal from './AppModal'

type SupportingRowModalProps = {
  show: boolean
  section: SupportingSection
  title: string
  onHide: () => void
  onSaved: () => void
}

function SupportingRowModal({
  show,
  section,
  title,
  onHide,
  onSaved,
}: SupportingRowModalProps) {
  const [concept, setConcept] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')
  const [details, setDetails] = useState('')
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
    const input: SupportingRowInput = {
      concept: concept.trim(),
      ...(amount === '' ? {} : { amount: Number(amount) }),
      ...(date ? { date } : {}),
      ...(details.trim() ? { details: details.trim() } : {}),
    }
    setSaving(true)
    try {
      await addSupportingRow(section, input)
      onSaved()
      notify('success', `${title} guardado correctamente.`)
      onHide()
    } catch (error) {
      notify(
        'danger',
        getApiErrorMessage(
          error,
          `No fue posible guardar ${title.toLowerCase()}.`
        )
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppModal
      show={show}
      onHide={onHide}
      title={`Agregar ${title.toLowerCase()}`}
    >
      <Form noValidate validated={validated} onSubmit={submit}>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="supporting-concept">
            <Form.Label>Concepto o nombre</Form.Label>
            <Form.Control
              required
              maxLength={300}
              value={concept}
              onChange={(event) => setConcept(event.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              Indica un concepto o nombre.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="supporting-amount">
            <Form.Label>Importe (opcional)</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="supporting-date">
            <Form.Label>Fecha (opcional)</Form.Label>
            <Form.Control
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </Form.Group>
          <Form.Group controlId="supporting-details">
            <Form.Label>Notas o detalles (opcional)</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              maxLength={2000}
              value={details}
              onChange={(event) => setDetails(event.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar'}
          </Button>
        </Modal.Footer>
      </Form>
    </AppModal>
  )
}

export default SupportingRowModal
