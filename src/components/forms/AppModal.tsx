import { Modal } from 'react-bootstrap'
import type { PropsWithChildren } from 'react'

type AppModalProps = PropsWithChildren<{
  show: boolean
  title: string
  onHide: () => void
}>

function AppModal({ show, title, onHide, children }: AppModalProps) {
  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      aria-labelledby="app-modal-title"
    >
      <Modal.Header closeButton>
        <Modal.Title id="app-modal-title">{title}</Modal.Title>
      </Modal.Header>
      {children}
    </Modal>
  )
}

export default AppModal
