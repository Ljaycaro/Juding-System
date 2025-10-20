import { useState, useEffect } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Add } from "iconsax-reactjs";
import styles from "./ViolationsManagement.module.css";
import { EventsServiceProvider } from "../../../api/EventsServiceProvider";
import type { IEventModel } from "../../../models/EventModels";
import type { ViolationModel } from "../../../models/ViolationModels";

type MultiSelectOption = {
  value: string;
  label: string;
  checked?: boolean;
};

type NewViolationOverlayProps = {
  show: boolean;
  handleClose: () => void;
  onSave: (violation: ViolationModel) => void;
};

function NewViolationOverlay({ show, handleClose, onSave }: NewViolationOverlayProps) {
  const [violationName, setViolationName] = useState("");
  const [description, setDescription] = useState("");
  const [deduction, setDeduction] = useState<number | "">("");
  const [selectedEventId, setSelectedEventId] = useState<string>("");
  const [events, setEvents] = useState<IEventModel[]>([]);
  const [options, setOptions] = useState<MultiSelectOption[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const evs = await EventsServiceProvider.getEvents();
        setEvents(evs || []);
      } catch (e) {
        console.error("Failed to load events", e);
        setEvents([]);
      }
    };
    if (show) fetchEvents();
  }, [show]);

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
    if (!isFormValid) return;

    const selectedEvent = events.find((e) => String(e.id) === selectedEventId);

    // onSave({
    //   violationName: violationName.trim(),
    //   description: description.trim(),
    //   deduction: Number(deduction),
    //   eventName: selectedEvent?.event_name ?? "",
    //   event_id: selectedEvent?.id,
    // });

    onSave({
      violationName: violationName.trim(),
      description: description.trim(),
      deduction: Number(deduction),
      event_id: selectedEvent?.id,
      eventName: selectedEvent?.event_name ?? "",
    });

    setViolationName("");
    setDescription("");
    setDeduction("");
    setSelectedEventId("");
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
                {setDeduction(Math.abs(parseFloat(e.target.value))); console.log('set: ' + Math.abs(parseFloat(e.target.value)))}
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
              disabled={events.length === 0}
            >
              {events.length === 0 ? (
                <option value="">No events available</option>
              ) : (
                <>
                  <option value="" disabled hidden>
                    Select Event
                  </option>
                  {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </>
              )}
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
          disabled={!isFormValid || events.length === 0}
          onClick={handleSave}
        >
          Add
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default NewViolationOverlay;
