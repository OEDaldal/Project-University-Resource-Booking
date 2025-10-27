import { useState } from 'react';
import { Modal, Button, Row, Col, Card } from 'react-bootstrap';

export interface ImageOptions {
  id: string;
  title: string;
  src: string;
}

interface ImagePickerModalProps {
  show: boolean;
  onHide: () => void;
  onSelect: (imageSrc: string) => void;
  images: ImageOptions[];
  initialSelectedId?: string;
}

function ImagePickerModal({ show, onHide, onSelect, images, initialSelectedId }: ImagePickerModalProps) {
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedId ?? null);

  const handleConfirm = () => {
    const selectedImage = images.find((img) => img.id === selectedId);
    if (selectedImage) {
      onSelect(selectedImage.src);
      onHide();
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Select Resource Image</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* Image selection grid */}
        <Row xs={1} sm={2} md={3} lg={4} className="g-3">
          {images.map((image) => (
            <Col key={image.id}>
              <Card
                className={`h-100 border ${selectedId === image.id ? 'border-primary' : ''}`}
                onClick={() => setSelectedId(image.id)}
                style={{ cursor: 'pointer' }}
              >
                <Card.Img variant="top" src={image.src} alt={image.title} style={{ height: '120px', objectFit: 'cover'}} />
                <Card.Body className="p-2 text-center">
                  <Card.Text className="small mb-0">{image.title}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleConfirm} disabled={!selectedId}>
          Use Selected Image
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ImagePickerModal;
