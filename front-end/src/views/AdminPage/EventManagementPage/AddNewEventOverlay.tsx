import { useState, ChangeEvent } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Add, Trash } from "iconsax-reactjs";
import styles from "./EventManagement.module.css";

type Criteria = {
  criteria: string;
  percentage: string; // keep as string for input control
  description: string;
};

type AddEventOverlayProps = {
  show: boolean;
  handleClose: () => void;
  onSave: (event: {
    eventName: string;
    eventType: string;
    eventLevel: string;
    criteria: Criteria[];
  }) => void;
};

function AddNewEventOverlay({ show, handleClose, onSave }: AddEventOverlayProps) {
  const [eventName, setEventName] = useState("");
  const [eventType, setEventType] = useState("");
  const [eventLevel, setEventLevel] = useState("");
  const [criteriaList, setCriteriaList] = useState<Criteria[]>([
    { criteria: "", percentage: "", description: "" },
  ]);
  const [touched, setTouched] = useState(false);

  const addCriteria = () => {
    setCriteriaList([
      ...criteriaList,
      { criteria: "", percentage: "", description: "" },
    ]);
  };

  const removeCriteria = (index: number) => {
    setCriteriaList(criteriaList.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, field: keyof Criteria, value: string) => {
    const updated = [...criteriaList];
    updated[index][field] = value;
    setCriteriaList(updated);
  };

  // Convert percentage strings to numbers for calculation
  const totalPercentage = criteriaList.reduce((sum, c) => {
    const num = parseFloat(c.percentage);
    return sum + (isNaN(num) ? 0 : num);
  }, 0);

  const hasEmptyCriteria = criteriaList.some((c) => !c.criteria.trim());
  const isFormValid =
    eventName.trim() !== "" &&
    eventType.trim() !== "" &&
    eventLevel.trim() !== "" &&
    totalPercentage === 100 &&
    !hasEmptyCriteria;

  const handleSave = () => {
    setTouched(true); // mark as touched so validation shows

    if (isFormValid) {
      onSave({
        eventName,
        eventType,
        eventLevel,
        criteria: criteriaList,
      });
      handleClose();

      // reset
      setEventName("");
      setEventType("");
      setEventLevel("");
      setCriteriaList([{ criteria: "", percentage: "", description: "" }]);
      setTouched(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header>
        <Modal.Title>
          <Add size="20" color="#000" className="justify-content-center" /> Add
          New Event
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
            <Form.Control.Feedback type="invalid">
              Event name is required.
            </Form.Control.Feedback>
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
                Enter Type
              </option>
              <option value="Academic Evenst">Academic Event</option>
              <option value="Socio-Cultural Events">Socio-Cultural Event</option>
              <option value="Sport Events">Socio-Cultural Event</option>
              <option value="Hiyas ng NDDU">Hiyas ng NDDU</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              Event type is required.
            </Form.Control.Feedback>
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
                Enter Level
              </option>
              <option value="Major">Major</option>
              <option value="Minor">Minor</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              Event level is required.
            </Form.Control.Feedback>
          </Col>
        </Row>

        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5>Criteria List</h5>
          <Button
            className={styles["white-btn"]}
            variant="secondary"
            size="sm"
            onClick={addCriteria}
          >
            Add Criteria
          </Button>
        </div>

        {criteriaList.map((c, index) => (
          <Row key={index} className="mb-3 border p-2 rounded">
            <Col md={3}>
              <Form.Control
                placeholder="Enter Criteria"
                value={c.criteria}
                isInvalid={touched && !c.criteria.trim()}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  handleChange(index, "criteria", e.target.value)
                }
              />
              <Form.Control.Feedback type="invalid">
                Criteria name is required.
              </Form.Control.Feedback>
            </Col>
            <Col md={2}>
              <Form.Control
                type="number"
                min="0"
                max="100"
                placeholder="Enter %"
                value={c.percentage}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  handleChange(index, "percentage", e.target.value)
                }
              />
            </Col>
            <Col md={6}>
              <Form.Control
                placeholder="Write description"
                value={c.description}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  handleChange(index, "description", e.target.value)
                }
              />
            </Col>
            <Col md={1} className="d-flex align-items-center">
              <Trash
                size="20"
                color="#A7080A"
                style={{ cursor: "pointer" }}
                onClick={() => removeCriteria(index)}
              />
            </Col>
          </Row>
        ))}

        <div className="fw-bold mt-3 d-flex justify-content-end align-items-center">
          TOTAL PERCENTAGE:{" "}
          <span
            className={
              totalPercentage === 100
                ? "text-success"
                : totalPercentage > 100
                ? "text-danger"
                : "text-warning"
            }
            style={{ marginLeft: "8px" }}
          >
            {totalPercentage}%
          </span>
        </div>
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
          Add Event
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default AddNewEventOverlay;
