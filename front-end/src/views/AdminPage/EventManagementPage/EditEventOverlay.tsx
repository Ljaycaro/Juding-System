import { useState, useEffect, ChangeEvent } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Edit, Trash } from "iconsax-reactjs";
import styles from "./EventManagement.module.css";
import axios from "axios";

type Criteria = {
  id?: number;
  name: string;
  percentage: number;
  description?: string;
};

type EventItem = {
  id?: number; // optional id for backend reference
  eventName: string;
  eventType: string;
  eventLevel: string;
  criteria: Criteria[];
};

type EditEventOverlayProps = {
  show: boolean;
  handleClose: () => void;
  eventToEdit: EventItem;
  editIndex: number;
  onUpdate: (updatedEvent: EventItem, index: number) => void;
};

function EditEventOverlay({
  show,
  handleClose,
  eventToEdit,
  editIndex,
  onUpdate,
}: EditEventOverlayProps) {
  const [eventName, setEventName] = useState("");
  const [eventType, setEventType] = useState("");
  const [eventLevel, setEventLevel] = useState("");
  const [criteriaList, setCriteriaList] = useState<Criteria[]>([
    { name: "", percentage: 0, description: "" },
  ]);
  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (eventToEdit) {
      setEventName(eventToEdit.eventName);
      setEventType(eventToEdit.eventType);
      setEventLevel(eventToEdit.eventLevel);
      // convert percentages to numbers if needed
      setCriteriaList(
        eventToEdit.criteria.map((c) => ({
          id: c.id,
          name: c.name || c.criteria,
          percentage: typeof c.percentage === "string" ? parseFloat(c.percentage) : c.percentage,
          description: c.description,
        }))
      );
      setTouched(false);
    }
  }, [eventToEdit, show]);

  const addCriteria = () => {
    setCriteriaList([...criteriaList, { name: "", percentage: 0, description: "" }]);
  };

  const removeCriteria = (index: number) => {
    setCriteriaList(criteriaList.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, field: keyof Criteria, value: string | number) => {
    const updated = [...criteriaList];
    if (field === "percentage") {
      updated[index][field] = Number(value) || 0;
    } else {
      updated[index][field] = value as string;
    }
    setCriteriaList(updated);
  };

  const totalPercentage = criteriaList.reduce((sum, c) => sum + (c.percentage || 0), 0);
  const hasEmptyCriteria = criteriaList.some((c) => !c.name.trim());
  const isFormValid =
    eventName.trim() !== "" &&
    eventType.trim() !== "" &&
    eventLevel.trim() !== "" &&
    totalPercentage === 100 &&
    !hasEmptyCriteria;

  const handleUpdate = async () => {
    setTouched(true);
    if (!isFormValid) return;

    setSaving(true);
    const token = localStorage.getItem("token");

    try {
      const response = await axios.put(
        `http://localhost:8000/api/events/${eventToEdit.id}`,
        {
          event_name: eventName,
          event_type: eventType,
          event_level: eventLevel,
          criteria: criteriaList.map((c) => ({
            ...c,
            percentage: Number(c.percentage),
          })),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      onUpdate(
        {
          id: response.data.id,
          eventName: response.data.event_name,
          eventType: response.data.event_type,
          eventLevel: response.data.event_level,
          criteria: response.data.criteria,
        },
        editIndex
      );

      handleClose();
    } catch (error: any) {
      console.error("Failed to update event:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to update event. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header>
        <Modal.Title>
          <Edit size="20" color="#000" className="me-2" /> Edit Event
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="mb-3">
          <Col>
            Event Name
            <Form.Control
              placeholder="Enter Name"
              value={eventName}
              isInvalid={touched && !eventName.trim()}
              onChange={(e) => setEventName(e.target.value)}
            />
            <Form.Control.Feedback type="invalid">Event name is required.</Form.Control.Feedback>
          </Col>
          <Col>
            Event Type
            <Form.Select
              value={eventType}
              isInvalid={touched && !eventType.trim()}
              onChange={(e) => setEventType(e.target.value)}
              className={styles["event-select"]}
            >
              <option value="" disabled hidden>
                Select Type
              </option>
              <option value="Academic Events">Academic Event</option>
              <option value="Socio-Cultural Events">Socio-Cultural Event</option>
              <option value="Sport Events">Sport Event</option>
              <option value="Hiyas ng NDDU">Hiyas ng NDDU</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">Event type is required.</Form.Control.Feedback>
          </Col>
          <Col>
            Event Level
            <Form.Select
              value={eventLevel}
              isInvalid={touched && !eventLevel.trim()}
              onChange={(e) => setEventLevel(e.target.value)}
              className={styles["event-select"]}
            >
              <option value="" disabled hidden>
                Select Level
              </option>
              <option value="Major">Major</option>
              <option value="Minor">Minor</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">Event level is required.</Form.Control.Feedback>
          </Col>
        </Row>

        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5>Criteria List</h5>
          <Button className={styles["white-btn"]} variant="secondary" size="sm" onClick={addCriteria}>
            Add Criteria
          </Button>
        </div>

        {criteriaList.map((c, index) => (
          <Row key={index} className="mb-3 border p-2 rounded">
            <Col md={3}>
              <Form.Control
                placeholder="Enter Criteria"
                value={c.name}
                isInvalid={touched && !c.name.trim()}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(index, "name", e.target.value)}
              />
              <Form.Control.Feedback type="invalid">Criteria name is required.</Form.Control.Feedback>
            </Col>
            <Col md={2}>
              <Form.Control
                type="number"
                min="0"
                max="100"
                placeholder="Enter %"
                value={c.percentage}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(index, "percentage", Number(e.target.value))}
              />
            </Col>
            <Col md={6}>
              <Form.Control
                placeholder="Write description"
                value={c.description}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(index, "description", e.target.value)}
              />
            </Col>
            <Col md={1} className="d-flex align-items-center">
              <Trash size="20" color="#A7080A" style={{ cursor: "pointer" }} onClick={() => removeCriteria(index)} />
            </Col>
          </Row>
        ))}

        <div className="fw-bold mt-3 d-flex justify-content-end align-items-center">
          TOTAL PERCENTAGE:{" "}
          <span
            className={
              totalPercentage === 100 ? "text-success" : totalPercentage > 100 ? "text-danger" : "text-warning"
            }
            style={{ marginLeft: "8px" }}
          >
            {totalPercentage}%
          </span>
        </div>
      </Modal.Body>
      <Modal.Footer className="d-flex justify-content-end">
        <Button className={styles["white-btn"]} variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button className={styles["edit-save-btn"]} disabled={!isFormValid || saving} onClick={handleUpdate}>
          {saving ? "Saving..." : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default EditEventOverlay;
