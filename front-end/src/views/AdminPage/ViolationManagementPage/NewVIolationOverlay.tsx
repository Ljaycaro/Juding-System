import { useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Add } from "iconsax-reactjs";
import styles from "./ViolationsManagement.module.css";
import type { Violation } from "./ViolationManagement";
import { RedButton } from "../../../components/RedButton";

// Event type (from your placeholderEvents or backend)
type EventItem = {
  eventName: string;
  eventType: string;
  eventLevel: string;
};

type NewViolationOverlayProps = {
  show: boolean;
  handleClose: () => void;
  onSave: (violation: Violation) => void;
  events: EventItem[];
};

function NewViolationOverlay({
  show,
  handleClose,
  onSave,
  events,
}: NewViolationOverlayProps) {
  const [violationName, setViolationName] = useState("");
  const [description, setDescription] = useState("");
  const [deduction, setDeduction] = useState<number | "">("");
  const [category, setCategory] = useState("");
  const [eventName, setEventName] = useState("");

  const isFormValid =
    violationName.trim() &&
    description.trim() &&
    deduction !== "" &&
    category.trim() &&
    eventName.trim();

  const handleSave = () => {
    if (!isFormValid) return;

    onSave({
      violationName: violationName.trim(),
      description: description.trim(),
      deduction: Number(deduction),
      category: category.trim(),
      eventName: eventName.trim(),
    });

    // reset form
    setViolationName("");
    setDescription("");
    setDeduction("");
    setCategory("");
    setEventName("");
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <Add size="20" color="#000" /> Add Violation
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Row className="mb-3">
          <Col>
            Violation Name
            <Form.Control
              placeholder="Enter Name"
              value={violationName}
              onChange={(e) => setViolationName(e.target.value)}
            />
          </Col>
          <Col>
            Deduction
            <Form.Control
              type="number"
              placeholder="Enter Deduction"
              value={deduction}
              onChange={(e) =>
                setDeduction(e.target.value === "" ? "" : Number(e.target.value))
              }
            />
          </Col>
        </Row>

        <Row className="mb-3">
          <Col>
            Type
            <Form.Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="" disabled hidden>
                Select Type
              </option>
              <option value="Academic Events">Academic</option>
              <option value="Socio-Cultural Events">Socio-Cultural</option>
              <option value="Sports Events">Sports</option>
              <option value="Hiyas ng NDDU">Hiyas ng NDDU</option>
            </Form.Select>
          </Col>
          <Col>
            Event
            <Form.Select
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
            >
              <option value="" disabled hidden>
                Select Event
              </option>
              {events.map((ev, idx) => (
                <option key={idx} value={ev.eventName}>
                  {ev.eventName} ({ev.eventLevel})
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>

        <Row>
          <Col>
            Description
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Enter Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Col>
        </Row>
      </Modal.Body>

      <Modal.Footer  className="d-flex justify-content-end">
        <Button
          className={styles["white-btn"]}
          variant="secondary"
          onClick={handleClose}
        >
          Cancel
        </Button>
        <Button
          className={styles["save-btn"]}
          disabled={!isFormValid}
          onClick={handleSave}
        >
          Add
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default NewViolationOverlay;
