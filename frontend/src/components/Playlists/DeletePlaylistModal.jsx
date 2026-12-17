import { Button, Modal } from "react-bootstrap";

const DeletePlaylistModal = ({ show, onHide, onConfirm }) => {
    return (
        <Modal
            show={show}
            onHide={onHide}
            data-testid="delete-playlist-modal"
        >
            <Modal.Header closeButton>
                <Modal.Title>Подтверждение</Modal.Title>
            </Modal.Header>
            <Modal.Body>Вы уверены, что хотите удалить плейлист?</Modal.Body>
            <Modal.Footer>
                <Button
                    variant="primary"
                    onClick={onConfirm}
                    data-testid="delete-playlist-confirm-btn"
                >
                    Да
                </Button>
                <Button
                    variant="secondary"
                    onClick={onHide}
                    data-testid="delete-playlist-cancel-btn"
                >
                    Нет
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default DeletePlaylistModal;