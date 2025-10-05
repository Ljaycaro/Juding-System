import { Card, Col, Container, Row } from "react-bootstrap";
import { BackButton } from "../../../components/BackButton";
import { Header } from "../../../components/Header";
import styles from "./EventManagement.module.css";
import { Edit, People, Trash } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import { useState, useEffect } from "react";
import axios from "axios";
import AddNewEventOverlay from "./AddNewEventOverlay";
import EditEventOverlay from "./EditEventOverlay";

type Criteria = {
  id?: number;
  name: string;
  percentage: number;
  description?: string;
};

type EventItem = {
  id?: number;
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
  const [editingEventIndex, setEditingEventIndex] = useState<number | null>(
    null
  );
  const [eventToEdit, setEventToEdit] = useState<EventItem | null>(null);

  // Auth token
  const token = localStorage.getItem("token");

  // Fetch events from backend
  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/events", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setEvents(
        res.data.map((e: any) => ({
          id: e.id,
          eventName: e.event_name,
          eventType: e.event_type,
          eventLevel: e.event_level,
          criteria: e.criteria.map((c: any) => ({
            id: c.id,
            name: c.name,
            percentage: c.percentage,
            description: c.description,
          })),
        }))
      );
    } catch (error) {
      console.error("Failed to fetch events:", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Add event
  const handleAddEvent = async (newEvent: EventItem) => {
    try {
      const res = await axios.post(
        "http://localhost:8000/api/events",
        {
          event_name: newEvent.eventName,
          event_type: newEvent.eventType,
          event_level: newEvent.eventLevel,
          criteria: newEvent.criteria, // backend handles creation
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const addedEvent = {
        id: res.data.id,
        eventName: res.data.event_name,
        eventType: res.data.event_type,
        eventLevel: res.data.event_level,
        criteria: res.data.criteria,
      };

      setEvents([...events, addedEvent]);
    } catch (error: any) {
      console.error("Failed to add event:", error.response?.data || error.message);
    }
  };

  // Update event
  const handleUpdateEvent = async (updatedEvent: EventItem, index: number) => {
    if (!updatedEvent.id) return;

    try {
      const res = await axios.put(
        `http://localhost:8000/api/events/${updatedEvent.id}`,
        {
          event_name: updatedEvent.eventName,
          event_type: updatedEvent.eventType,
          event_level: updatedEvent.eventLevel,
          criteria: updatedEvent.criteria, // backend deletes and re-adds
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const updated = {
        id: res.data.id,
        eventName: res.data.event_name,
        eventType: res.data.event_type,
        eventLevel: res.data.event_level,
        criteria: res.data.criteria,
      };

      setEvents(events.map((e, i) => (i === index ? updated : e)));
    } catch (error: any) {
      console.error("Failed to update event:", error.response?.data || error.message);
      alert(
        error.response?.data?.message || "Failed to update event. Please try again."
      );
    }
  };

  // Delete event
  const handleDeleteEvent = async (index: number) => {
    const event = events[index];
    if (!event.id) return;
    try {
      await axios.delete(`http://localhost:8000/api/events/${event.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEvents(events.filter((_, i) => i !== index));
    } catch (error) {
      console.error("Failed to delete event:", error);
    }
  };

  const handleEditClick = (event: EventItem, idx: number) => {
    setEditingEventIndex(idx);
    setEventToEdit(event);
    setShowEditModal(true);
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
                        <RedButton
                          className="px-4"
                          onClick={() => setShowAddModal(true)}
                        >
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
                        <div key={event.id} className={`d-flex w-100 ${styles["event"]} my-2`}>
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
                                      <p className="my-1">{c.name}</p>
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
