import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Col, Form, Modal, Row } from 'react-bootstrap'
import { updateMonth, type MonthlyRecord } from '../../api/months'
import { getApiErrorMessage } from '../../api/errors'
import { useNotifications } from '../../notifications/useNotifications'
import AppModal from './AppModal'

type MovementModalProps = {
  show: boolean
  month: MonthlyRecord
  editingIndex?: number
  onHide: () => void
  onSaved: (month: MonthlyRecord) => Promise<void>
}

function numberOrUndefined(value: string) {
  return value === '' ? undefined : Number(value)
}

function MovementModal({
  show,
  month,
  editingIndex,
  onHide,
  onSaved,
}: MovementModalProps) {
  const currentSections = month.sections ?? {}
  const editingEntry =
    editingIndex === undefined ? undefined : month.entries[editingIndex]
  const [concepto, setConcepto] = useState(editingEntry?.concepto ?? '')
  const [cantidad, setCantidad] = useState(
    editingEntry?.cantidad === null || editingEntry === undefined
      ? ''
      : String(editingEntry.cantidad)
  )
  const [fecha, setFecha] = useState(
    editingEntry?.fecha ?? new Date().toISOString().slice(0, 10)
  )
  const [total, setTotal] = useState(
    currentSections.total === undefined ? '' : String(currentSections.total)
  )
  const [pendiente, setPendiente] = useState(
    currentSections.pendiente === undefined
      ? ''
      : String(currentSections.pendiente)
  )
  const [sobrante, setSobrante] = useState(
    currentSections.sobrante === undefined
      ? ''
      : String(currentSections.sobrante)
  )
  const [validated, setValidated] = useState(false)
  const [saving, setSaving] = useState(false)
  const { notify } = useNotifications()

  const resetForm = () => {
    setConcepto('')
    setCantidad('')
    setFecha(new Date().toISOString().slice(0, 10))
    setTotal('')
    setPendiente('')
    setSobrante('')
    setValidated(false)
  }

  const handleHide = () => {
    resetForm()
    onHide()
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      setValidated(true)
      return
    }
    const sections = {
      ...currentSections,
      ...(total === '' ? {} : { total: numberOrUndefined(total) }),
      ...(pendiente === '' ? {} : { pendiente: numberOrUndefined(pendiente) }),
      ...(sobrante === '' ? {} : { sobrante: numberOrUndefined(sobrante) }),
    }
    setSaving(true)
    try {
      const entry = {
        concepto: concepto.trim(),
        cantidad: Number(cantidad),
        fecha,
        pagado: editingEntry?.pagado ?? false,
      }
      const entries =
        editingIndex === undefined
          ? [...month.entries, entry]
          : month.entries.map((existingEntry, index) =>
              index === editingIndex ? entry : existingEntry
            )
      const saved = await updateMonth({
        ...month,
        entries,
        sections,
      })
      await onSaved(saved)
      notify(
        'success',
        editingIndex === undefined
          ? 'Movimiento guardado correctamente.'
          : 'Movimiento actualizado correctamente.'
      )
      handleHide()
    } catch (error) {
      notify(
        'danger',
        getApiErrorMessage(error, 'No fue posible guardar el movimiento.')
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppModal
      show={show}
      onHide={() => {
        if (!saving) handleHide()
      }}
      title={
        editingIndex === undefined ? 'Agregar movimiento' : 'Editar movimiento'
      }
    >
      <Form noValidate validated={validated} onSubmit={submit}>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="movement-concept">
            <Form.Label>Concepto</Form.Label>
            <Form.Control
              required
              maxLength={300}
              value={concepto}
              onChange={(event) => setConcepto(event.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              Indica el concepto.
            </Form.Control.Feedback>
          </Form.Group>
          <Row className="g-3">
            <Col sm={6}>
              <Form.Group controlId="movement-amount">
                <Form.Label>Importe</Form.Label>
                <Form.Control
                  required
                  type="number"
                  step="0.01"
                  value={cantidad}
                  onChange={(event) => setCantidad(event.target.value)}
                />
                <Form.Control.Feedback type="invalid">
                  Indica un importe válido.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col sm={6}>
              <Form.Group controlId="movement-date">
                <Form.Label>Fecha</Form.Label>
                <Form.Control
                  required
                  type="date"
                  value={fecha}
                  onChange={(event) => setFecha(event.target.value)}
                />
                <Form.Control.Feedback type="invalid">
                  Indica la fecha.
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleHide} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" disabled={saving}>
            {saving
              ? 'Guardando…'
              : editingIndex === undefined
                ? 'Guardar movimiento'
                : 'Guardar cambios'}
          </Button>
        </Modal.Footer>
      </Form>
    </AppModal>
  )
}

export default MovementModal
