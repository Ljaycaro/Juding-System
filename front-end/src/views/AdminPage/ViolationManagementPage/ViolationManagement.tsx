import { Card, Col, Container, Row } from "react-bootstrap";
import { BackButton } from "../../../components/BackButton";
import { Header } from "../../../components/Header";
import styles from "./ViolationsManagement.module.css";
import { Edit, Trash, ShieldCross } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import { useEffect, useState } from "react";
import EditViolationOverlay from "./EditViolationOverlay";
import { ViolationServiceProvider } from "../../../api/ViolationServiceProvider";
import NewViolationOverlay from "./NewVIolationOverlay";

export type Violation = {
  id?: number;
  violationName: string;
  description: string;
  deduction: number;
  category?: string;
  eventName: string;
  event_id?: number;
};

type EventItem = {
  id: number;
  event_name: string;
};

export const ViolationManagement = () => {
  const [violations, setViolations] = useState<Violation[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingViolationIndex, setEditingViolationIndex] = useState<number | null>(null);
  const [violationToEdit, setViolationToEdit] = useState<Violation | null>(null);

  const loadViolations = async () => {
    const data = await ViolationServiceProvider.getViolations();
    setViolations(
      data.map((v) => ({
        id: v.id,
        violationName: v.violationName, 
        description: v.description,
        deduction: v.deduction,
        category: v.category,
        eventName: v.eventName ?? "",
        event_id: (v as any).event_id,
      }))
    );
  };

  const loadEvents = async () => {
    try {
      const res = await fetch("/api/events", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();
      const eventsArray = Array.isArray(data) ? data : data.data ?? [];
      setEvents(eventsArray);
    } catch (e) {
      console.error("Failed to fetch events", e);
    }
  };

  useEffect(() => {
    loadViolations();
    loadEvents();
  }, []);

  const handleAddViolation = async (newViolation: Violation) => {
    const eventObj = events.find((e) => e.event_name === newViolation.eventName);
    const created = await ViolationServiceProvider.createViolation({
      violationName: newViolation.violationName,
      description: newViolation.description,
      deduction: newViolation.deduction,
      category: newViolation.category,
      event_id: eventObj?.id,
    });
    setViolations((prev) => [
      ...prev,
      {
        id: created.id,
        violationName: created.violationName,
        description: created.description,
        deduction: created.deduction,
        category: created.category,
        eventName: created.eventName ?? "",
        event_id: (created as any).event_id,
      },
    ]);
  };

  const handleDeleteViolation = async (index: number) => {
    const violation = violations[index];
    if (!violation.id) return;
    await ViolationServiceProvider.deleteViolation(violation.id);
    setViolations(violations.filter((_, i) => i !== index));
  };

  const handleEditClick = (violation: Violation, idx: number) => {
    setEditingViolationIndex(idx);
    setViolationToEdit({ ...violation }); 
    setShowEditModal(true);
  };

  const handleUpdateViolation = async (updatedViolation: Violation, index: number) => {
    const eventObj = events.find((e) => e.event_name === updatedViolation.eventName);
    if (!updatedViolation.id) return;

    const updated = await ViolationServiceProvider.updateViolation(updatedViolation.id, {
      violationName: updatedViolation.violationName,
      description: updatedViolation.description,
      deduction: updatedViolation.deduction,
      category: updatedViolation.category,
      event_id: eventObj?.id,
    });

    setViolations((prev) =>
      prev.map((v, i) =>
        i === index
          ? {
              id: updated.id,
              violationName: updated.violationName,
              description: updated.description,
              deduction: updated.deduction,
              category: updated.category,
              eventName: updated.eventName ?? "",
              event_id: (updated as any).event_id,
            }
          : v
      )
    );
  };

  return (
    <>
      <Header>
        <BackButton />
      </Header>

      <div className="d-flex w-100 flex-column align-items-center">
        <div className="w-100 d-flex justify-content-center">
          <h1 className="my-5 bold">Violation Management</h1>
        </div>
        <Container>
          <Row>
            <Col className="h-100">
              <Card>
                <Card.Body className="px-4 py-0">
                  <div className="d-flex flex-row w-100">
                    <div className="d-flex w-50">
                      <ShieldCross size="32" color="#A7080A" className="me-3 my-4" />
                      <h4 className="my-4">Violations ({violations.length})</h4>
                    </div>
                    <div className="d-flex w-50 align-items-center justify-content-end">
                      <RedButton
                        className="px-4 py-0"
                        onClick={() => setShowAddModal(true)}
                      >
                        + Add Violations
                      </RedButton>
                    </div>
                  </div>

                  <div className="d-flex flex-column w-100 my-4">
                    {violations.map((violation, index) => (
                      <div
                        key={index}
                        className="d-flex flex-row align-items-center justify-content-between border-bottom py-3"
                      >
                        <Card className="d-flex w-100" style={{ borderRadius: "16px" }}>
                          <Card.Header style={{ borderBottom: "none", background: "white" }}>
                            <div className="d-flex justify-content-between align-items-center">
                              <div className="d-flex align-items-start ">
                                <div
                                  style={{
                                    color: "#A7080A",
                                    fontWeight: "bold",
                                    marginRight: "30px",
                                    whiteSpace: "nowrap",
                                    fontSize: "20px",
                                  }}
                                >
                                  -{violation.deduction}
                                </div>

                                <div>
                                  <h4 className="mb-1" style={{ marginRight: "100px" }}>
                                    {violation.violationName}
                                  </h4>
                                </div>
                                <div className="ms-4">
                                  <p
                                    className="mb-6"
                                    style={{
                                      display: "-webkit-box",
                                      WebkitLineClamp: 3,
                                      WebkitBoxOrient: "vertical",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                    }}
                                  >
                                    {violation.description}
                                  </p>
                                </div>
                              </div>

                              <div className="d-flex ms-2">
                                <div
                                  className="p-1 mx-1"
                                  style={{ cursor: "pointer" }}
                                  onClick={() => handleEditClick(violation, index)}
                                >
                                  <Edit size="18" color="#000" />
                                </div>
                                <div
                                  className="p-1 mx-1"
                                  style={{ cursor: "pointer" }}
                                  onClick={() => handleDeleteViolation(index)}
                                >
                                  <Trash size="18" color="#A7080A" />
                                </div>
                              </div>
                            </div>
                          </Card.Header>
                        </Card>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      <NewViolationOverlay
        show={showAddModal}
        handleClose={() => setShowAddModal(false)}
        onSave={handleAddViolation}

      />

      <EditViolationOverlay
        show={showEditModal}
        handleClose={() => setShowEditModal(false)}
        onUpdate={(updatedViolation) => {
          if (editingViolationIndex !== null)
            handleUpdateViolation(updatedViolation, editingViolationIndex);
          setShowEditModal(false);
        }}
        violationToEdit={violationToEdit}
      />
    </>
  );
};
