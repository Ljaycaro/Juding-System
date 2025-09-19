import { Card, Col, Container, Row } from "react-bootstrap";
import { BackButton } from "../../../components/BackButton";
import { Header } from "../../../components/Header";
import styles from "./ViolationsManagement.module.css";
import { Back, Edit, People, Trash, ShieldCross } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import { useState } from "react";


type Violation = {
    violationName: string;
    description: string;
    deduction: number;
    category: string;
}





export const ViolationManagement = () => {
    const _eventCategories = [
    "All",
    "Academic Events",
    "Socio-Cultural Events",
    "Sport Events",
    "Hiyas ng NDDU",
    
  ];

    const [violations, setViolations] = useState<Violation[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>("");

    // Add Violation Modal
    const [showAddModal, setShowAddModal] = useState(false);

    const [showEditModal, setShowEditModal] = useState(false);
    const [editingViolationIndex, setEditingViolationIndex] = useState<number | null>(null);
    const [violationToEdit, setViolationToEdit] = useState<Violation | null>(null);

    const handleAddViolation = (newViolation: Violation) => {
        setViolations([...violations, newViolation]);
    } 

    const handleDeleteViolation = (index: number) => {
        setViolations(violations.filter((_, i) => i !== index));
    }   

    const handleEditClick = (violation: Violation, idx: number) => {
        setEditingViolationIndex(idx);
        setViolationToEdit(violation);  
        setShowEditModal(true);
    }   

    const handleUpdateViolation = (updatedViolation: Violation, index: number) => {
        setViolations(violations.map((v, i) => (i === index ? updatedViolation : v)));
    }
    const filteredViolations =
    selectedCategory === "All"
      ? violations
      : violations.filter((v) => v.category === selectedCategory);

    return (
        <>
         <Header>
            <BackButton/>
         </Header>

         <div className="d-flex w-100 flex-column align-items-center">
            <div className="w-100 d-flex justify-content-center">
          <h1 className="my-5 bold">Violation Management</h1>
        </div>
        <Container>
            <Row>
                <Col className="h-100">
                    <Card>
                        <Card.Body className = "px-4 py-0">
                            <div className="d-flex flex-row w-100">
                            <div className="d-flex w-50">
                            <ShieldCross size="32" color="#A7080A" className="me-3 my-4" />
                            <h4 className="my-4">Violations ({violations.length})</h4>
                            </div>
                            <div className="d-flex w-50 align-items-center justify-content-end">
                            <div className="d-flex h-50">
                                <RedButton className="px-4 py-0" onClick={() => setShowAddModal(true)}>
                                + Add Violations
                                </RedButton>
                            </div>
                            </div>
                        </div>

                        <div className = {`${styles["category-tab"]} d-flex w-100 align-items-center`}>
                            {_eventCategories.map((eventCategory) => (
                             <div
                        key={eventCategory}
                        className={`${styles["event-category"]} d-flex w-100 align-items-center justify-content-center ${
                          selectedCategory === eventCategory ? styles["event-category-selected"] : ""
                        }`}
                        onClick={() => setSelectedCategory(eventCategory)}
                      >
                        <h6 className="m-1">{eventCategory}</h6>
                      </div>
                            ))}
                      </div>
                        <div className="d-flex flex-column w-100 my-4">
                            {violations.filter((violation) => !selectedCategory 
                            || violation.category === selectedCategory).map((violation, index) => (
                               <div key={index} className = "d-flex flex-row align-items-center justify-content-between border-bottom py-3">  
                                    <Card className = "d-flex w-100" style={{ borderRadius: "16px" }}>
                                        <Card.Header style={{ borderBottom: "none" }}>
                                <div className="d-flex justify-content-between p-2 pb-0">
                                <div color = "#A7080A ">{violation.deduction}</div>
                                <h6>{violation.violationName}</h6>
                                <div className = "m-0 text-muted small"> 
                                    {violation.description}
                                </div>
                                <div className="d-flex">
                                  <div
                                    className="p-1 mx-1"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => handleEditClick(violation, index)}
                                  >
                                    <Edit size="16" color="#000" />
                                  </div>
                                  <div
                                    className="p-1 mx-1"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => handleDeleteViolation(index)}
                                  >
                                    <Trash size="16" color="#A7080A" />
                                        </div>
                                    </div>
                                </div>

                                 

                                        </Card.Header>
                                    </Card>
                                
                               </div>
                             )

                            )}
                        </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>


          
        </div>
        </>
    )
}