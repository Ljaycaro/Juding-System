import { useState, useEffect } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Edit } from "iconsax-reactjs";
import styles from "./ViolationsManagement.module.css";
import type { Violation } from "./ViolationManagement";
import { RedButton } from "../../../components/RedButton";
import { EventsServiceProvider } from "../../../api/EventsServiceProvider";

type EventItem = {
  id: number;
  event_name: string;
};

type MultiSelectOption = {
  value: string;
  label: string;
  checked?: boolean;
};

type EditViolationOverlayProps = {
  show: boolean;
  handleClose: () => void;
  onUpdate: (violation: Violation) => void;
  violationToEdit: Violation | null;
};

function EditViolationOverlay({
  show,
  handleClose,
  onUpdate,
  violationToEdit,
}: EditViolationOverlayProps) {
  const [violationName, setViolationName] = useState("");
  const [description, setDescription] = useState("");
  const [deduction, setDeduction] = useState<number | "">("");
  const [selectedEventId, setSelectedEventId] = useState<string>("");
  const [events, setEvents] = useState<EventItem[]>([]);
  const [options, setOptions] = useState<MultiSelectOption[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const evs = await EventsServiceProvider.getEvents();
        setEvents(evs || []);
      } catch (e) {
        console.error("Failed to load events", e);
      }
    };
    if (show) fetchEvents();
  }, [show]);

  useEffect(() => {
    if (violationToEdit) {
      setViolationName(violationToEdit.violationName);
      setDescription(violationToEdit.description);
      setDeduction(violationToEdit.deduction);
      setSelectedEventId(String(violationToEdit.event_id ?? ""));
    }
  }, [violationToEdit]);

  useEffect(() => {
    setOptions(
      events.map((ev) => ({
        value: String(ev.id),
        label: ev.event_name,
        checked: selectedEventId === String(ev.id),
      }))
    );
  }, [events, selectedEventId]);

  const isFormValid =
    violationName.trim() &&
    description.trim() &&
    deduction !== "" &&
    selectedEventId.trim();

  const handleSave = () => {
    if (!isFormValid || !violationToEdit) return;

    const selectedEvent = events.find((e) => String(e.id) === selectedEventId);

    onUpdate({
      id: violationToEdit.id,
      violationName: violationName.trim(),
      description: description.trim(),
      deduction: Number(deduction),
      eventName: selectedEvent?.event_name ?? "",
      event_id: selectedEvent?.id,
      category: violationToEdit.category,
    });

    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <Edit size="20" color="#000" /> Edit Violation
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
            Event
            <Form.Select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
            >
              <option value="" disabled hidden>
                Select Event
              </option>
              {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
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

      <Modal.Footer className="d-flex justify-content-end">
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
          Update
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default EditViolationOverlay;
