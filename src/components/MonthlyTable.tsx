import { Button, Form, Table } from 'react-bootstrap'
import type { MonthlyEntry, MonthlySections } from '../api/months'
import { formatDisplayDate } from '../utils/date'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenToSquare, faTrashCan } from '@fortawesome/free-solid-svg-icons'
import { formatAmount } from '../utils/amount.ts'

export type MonthlyTableProps = {
  title: string
  items: Array<MonthlyEntry>
  sections?: MonthlySections
  onEdit?: (index: number) => void
  onPaidChange: (index: number, paid: boolean) => void
  savingPaid: boolean
}

function MonthlyTable({
  title,
  items,
  sections,
  onEdit,
  onPaidChange,
  savingPaid,
}: MonthlyTableProps) {
  return (
    <section aria-labelledby="monthly-table-heading">
      <h2
        id="monthly-table-heading"
        className="app-heading mb-3 text-xl font-semibold"
      >
        {title}
      </h2>
      <div className="table-responsive">
        <Table hover className="app-monthly-table mb-0">
          <caption className="visually-hidden">Conceptos de {title}</caption>
          <thead>
            <tr>
              <th scope="col">Concepto</th>
              <th scope="col">Cantidad</th>
              <th scope="col">Fecha</th>
              <th scope="col">Pagado</th>
              {onEdit && <th scope="col">Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {items.length ? (
              items.map((item, index) => (
                <tr key={`${item.concepto}-${item.fecha}-${index}`}>
                  <td>{item.concepto}</td>
                  <td>{formatAmount(item.cantidad)}</td>
                  <td>{formatDisplayDate(item.fecha)}</td>
                  <td>
                    <div className="flex justify-center">
                      <Form.Check
                        type="checkbox"
                        aria-label={`Pagado: ${item.concepto}`}
                        checked={item.pagado === true}
                        disabled={savingPaid}
                        onChange={(event) =>
                          onPaidChange(index, event.currentTarget.checked)
                        }
                      />
                    </div>
                  </td>
                  {onEdit && (
                    <td>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline-primary"
                          disabled={savingPaid}
                          onClick={() => onEdit(index)}
                        >
                          <FontAwesomeIcon icon={faPenToSquare} />
                        </Button>
                        <Button size="sm" variant="outline-danger">
                          <FontAwesomeIcon icon={faTrashCan} />
                        </Button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={onEdit ? 5 : 4}
                  className="app-muted text-center py-4"
                >
                  Sin movimientos cargados todavía.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
      {sections &&
        (sections.pendiente !== undefined ||
          sections.sobrante !== undefined) && (
          <dl className="app-summary-grid mb-0 mt-3">
            {sections.pendiente !== undefined && (
              <>
                <dt>Pendiente</dt>
                <dd>{formatAmount(sections.pendiente)}</dd>
              </>
            )}
            {sections.sobrante !== undefined && (
              <>
                <dt>Sobrante manual</dt>
                <dd>{formatAmount(sections.sobrante)}</dd>
              </>
            )}
          </dl>
        )}
    </section>
  )
}

export default MonthlyTable
