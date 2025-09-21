import { Card, Col, Container, Row } from "react-bootstrap";
import { BackButton } from "../../../components/BackButton";
import { Header } from "../../../components/Header";
import styles from "./ViolationsManagement.module.css";
import { Edit, Trash, ShieldCross } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import { useState } from "react";
import NewViolationOverlay from "./NewViolationOverlay"; // 
import EditViolationOverlay from  "./EditViolationOverlay"; // 

type Violation = {
  violationName: string;
  description: string;
  deduction: number;
  
  category: string;
  eventName: string;
};

export const ViolationManagement = () => {
  const _eventCategories = [
    "All",
    "Academic Events",
    "Socio-Cultural Events",
    "Sport Events",
    "Hiyas ng NDDU",
  ];

  const [violations, setViolations] = useState<Violation[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Add Violation Modal
  const [showAddModal, setShowAddModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingViolationIndex, setEditingViolationIndex] = useState<
    number | null
  >(null);
  const [violationToEdit, setViolationToEdit] = useState<Violation | null>(null);

  const handleAddViolation = (newViolation: Violation) => {
    setViolations([...violations, newViolation]);
  };

  const handleDeleteViolation = (index: number) => {
    setViolations(violations.filter((_, i) => i !== index));
  };

  const handleEditClick = (violation: Violation, idx: number) => {
    setEditingViolationIndex(idx);
    setViolationToEdit(violation);
    setShowEditModal(true);
  };

  const handleUpdateViolation = (
    updatedViolation: Violation,
    index: number
  ) => {
    setViolations(
      violations.map((v, i) => (i === index ? updatedViolation : v))
    );
  };

  const filteredViolations =
    selectedCategory === "All"
      ? violations
      : violations.filter((v) => v.category === selectedCategory);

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
                      <ShieldCross
                        size="32"
                        color="#A7080A"
                        className="me-3 my-4"
                      />
                      <h4 className="my-4">Violations ({violations.length})</h4>
                    </div>
                    <div className="d-flex w-50 align-items-center justify-content-end">
                      <div className="d-flex h-50">
                        <RedButton
                          className="px-4 py-0"
                          onClick={() => setShowAddModal(true)}
                        >
                          + Add Violations
                        </RedButton>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${styles["category-tab"]} d-flex w-100 align-items-center`}
                  >
                    {_eventCategories.map((eventCategory) => (
                      <div
                        key={eventCategory}
                        className={`${styles["event-category"]} d-flex w-100 align-items-center justify-content-center ${
                          selectedCategory === eventCategory
                            ? styles["event-category-selected"]
                            : ""
                        }`}
                        onClick={() => setSelectedCategory(eventCategory)}
                      >
                        <h6 className="m-1">{eventCategory}</h6>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex flex-column w-100 my-4">
                    {filteredViolations.map((violation, index) => (
                      <div
                        key={index}
                        className="d-flex flex-row align-items-center justify-content-between border-bottom py-3"
                      >
                        <Card
                          className="d-flex w-100"
                          style={{ borderRadius: "16px" }}
                        >
                          <Card.Header style={{ borderBottom: "none", background: "white" }}>
                            <div className="d-flex justify-content-between align-items-center">
                              {/* Left side */}
                              <div className="d-flex align-items-start ">
                                {/* Deduction */}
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

                                {/* Title + Description */}
                                <div className="">
                                  <h4 className="mb-1" style={{marginRight: "100px"}}>{violation.violationName}</h4>
            
                                </div>
                                <div className="ms-4">
                                  <p className="mb-6" style={{display: "-webkit-box",
                                    WebkitLineClamp: 3,   // ✅ limit to 3 lines
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis", }}>
                                    {violation.description} 
                                  </p>
                                  </div>
                              </div>

                              {/* Right side (actions) */}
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
        events={[
          {
            eventName: "Cheerdance Competition",
            eventType: "Socio-Cultural",
            eventLevel: "Major",
            
          },
          {
            eventName: "Quiz Bee",
            eventType: "Academic",
            eventLevel: "Minor",
          },
        ]}
      />

      <EditViolationOverlay
        show={showEditModal}
        handleClose={() => setShowEditModal(false)}
        onUpdate={(updatedViolation) => {
          if (editingViolationIndex !== null) {
            handleUpdateViolation(updatedViolation, editingViolationIndex);
          }
          setShowEditModal(false);
        }}
        events={[
          {
            eventName: "Cheerdance Competition",
            eventType: "Socio-Cultural",
            eventLevel: "Major",
          },
          {
            eventName: "Quiz Bee",
            eventType: "Academic",
            eventLevel: "Minor",
          },
        ]}
        violationToEdit={violationToEdit}
      />
    </>
  );
};
