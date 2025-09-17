import { Card, Col, Container, Row } from "react-bootstrap";
import { BackButton } from "../../../components/BackButton";
import { Header } from "../../../components/Header";
import styles from "./EventManagement.module.css";
import { Edit, People, Trash } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import { useState } from "react";
import AddNewEventOverlay from "./AddNewEventOverlay";
import EditEventOverlay from "./EditEventOverlay"; // new edit form
 
type Criteria = {
  criteria: string;
  percentage: string;
  description: string;
};

type EventItem = {
  eventName: string;
  eventType: string;
  eventLevel: string;
  criteria: Criteria[];
};

export const EventManagement = () => {
  const _eventCategories = [
    "Academic Events",
    "Socio-Cultural Events",
    "Sport Events",
    "Hiyas ng NDDU",
  ];

  const [events, setEvents] = useState<EventItem[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<string>("");

  // Add Event Modal
  const [showAddModal, setShowAddModal] = useState(false);

  // Edit Event Modal
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingEventIndex, setEditingEventIndex] = useState<number | null>(null);
  const [eventToEdit, setEventToEdit] = useState<EventItem | null>(null);

  const handleAddEvent = (newEvent: EventItem) => {
    setEvents([...events, newEvent]);
  };

  const handleDeleteEvent = (index: number) => {
    setEvents(events.filter((_, i) => i !== index));
  };

  const handleEditClick = (event: EventItem, idx: number) => {
    setEditingEventIndex(idx);
    setEventToEdit(event);
    setShowEditModal(true);
  };

  const handleUpdateEvent = (updatedEvent: EventItem, index: number) => {
    setEvents(events.map((e, i) => (i === index ? updatedEvent : e)));
  };

  return (
    <>
      <Header>
        <BackButton />
      </Header>

      <div className="d-flex w-100 flex-column align-items-center">
        <div className="w-100 d-flex justify-content-center">
          <h1 className="my-5 bold">Event Management</h1>
        </div>
        <Container>
          <Row>
            <Col className="h-100">
              <Card>
                <Card.Body className="px-4 py-0">
                  <div className="d-flex flex-row w-100">
                    <div className="d-flex w-50">
                      <People size="32" color="#000" className="me-3 my-4" />
                      <h4 className="my-4">Listed Events ({events.length})</h4>
                    </div>
                    <div className="d-flex w-50 align-items-center justify-content-end">
                      <div className="d-flex h-50">
                        <RedButton className="px-4" onClick={() => setShowAddModal(true)}>
                          + Add Event
                        </RedButton>
                      </div>
                    </div>
                  </div>

                  {/* Event Category Tabs */}
                  <div className={`${styles["event-type"]} d-flex w-100 align-items-center`}>
                    {_eventCategories.map((eventCategory) => (
                      <div
                        key={eventCategory}
                        className={`${styles["event-category"]} d-flex w-100 align-items-center justify-content-center ${
                          selectedEvent === eventCategory ? styles["event-category-selected"] : ""
                        }`}
                        onClick={() => setSelectedEvent(eventCategory)}
                      >
                        <h6 className="m-1">{eventCategory}</h6>
                      </div>
                    ))}
                  </div>

                  {/* Render Saved Events */}
                  <div className={`${styles["event-container"]} d-flex my-4 flex-column`}>
                    {events
                      .filter((event) => !selectedEvent || event.eventType === selectedEvent)
                      .map((event, idx) => (
                        <div key={idx} className={`d-flex w-100 ${styles["event"]} my-2`}>
                          <Card className="d-flex w-100" style={{ borderRadius: "16px" }}>
                            <Card.Header style={{ borderBottom: "none" }}>
                              <div className="d-flex justify-content-between p-2 pb-0">
                                <h6>{event.eventName}</h6>
                                <div className="d-flex">
                                  <div
                                    className="p-1 mx-1"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => handleEditClick(event, idx)}
                                  >
                                    <Edit size="16" color="#000" />
                                  </div>
                                  <div
                                    className="p-1 mx-1"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => handleDeleteEvent(idx)}
                                  >
                                    <Trash size="16" color="#A7080A" />
                                  </div>
                                </div>
                              </div>

                              <div className="d-flex w-100">
                                {event.criteria.map((c, i) => (
                                  <div key={i} className={`${styles["event-criteria"]} px-2 w-100`}>
                                    <div className={styles["event-criteria-name"]}>
                                      <p className="my-1">{c.criteria}</p>
                                    </div>
                                    <div className={styles["event-criteria-percentage"]}>
                                      <h6 className="m-0">{c.percentage}%</h6>
                                    </div>
                                  </div>
                                ))}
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

      {/* Add Event Modal */}
      <AddNewEventOverlay
        show={showAddModal}
        handleClose={() => setShowAddModal(false)}
        onSave={handleAddEvent}
      />

      {/* Edit Event Modal */}
      {eventToEdit !== null && editingEventIndex !== null && (
        <EditEventOverlay
          show={showEditModal}  
          handleClose={() => {
            setShowEditModal(false);
            setEventToEdit(null);
            setEditingEventIndex(null);
          }}
          eventToEdit={eventToEdit}
          editIndex={editingEventIndex}
          onUpdate={handleUpdateEvent}
        />
      )}
    </>
  );
};
