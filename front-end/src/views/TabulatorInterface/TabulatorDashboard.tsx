import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { TabulatorHeader } from "./TabulatorHeader";
import { Flag } from "iconsax-reactjs";
import { useNavigate } from "react-router-dom"; // ✅ import navigate
import styles from "./TabulatorDashboard.module.css";
import { TabulatorLogin } from "./TabulatorLoginPage/TabulatorLogin";
import type { IEventModel } from "../../models/EventModels";
import { TeamsServiceProvider } from "../../api/TeamsServiceProvider";
import { EventsServiceProvider } from "../../api/EventsServiceProvider";
import { UserServiceProvider } from "../../api/UserServiceProvider";
import { useAutoRequest } from "../../hooks/useAutoRequest";


export const TabulatorDashboard = () => {
  const navigate = useNavigate(); // ✅ hook for navigation

  
  const [eventTypes, setEventTypes] = useState<string[]>([]);
  const [selectedEventType, setSelectedEventType] = useState<string>('');
  const [filteredEvents, setFilteredEvents] = useState<IEventModel[]>([]);
  const [events, setEvents] = useState<IEventModel[]>();
  const {reload} = useAutoRequest(3000);

  // Placeholder API fetch (commented out until backend is ready)
  /*
  useEffect(() => {
    fetch("http://your-laravel-backend.test/api/events")
      .then((res) => res.json())
      .then((data) => {
        // Make sure backend returns [{ id, eventName, category }]
        setEvents(data);
      })
      .catch((err) => console.error("Error fetching events:", err));
  }, []);
  */

  // const filteredEvents = events.filter(
  //   (ev) => ev.event_type === selectedEventType
  // );

  const filterEventsBy = (eventType : string) =>{
    setSelectedEventType(eventType);
    if(!!eventType) setFilteredEvents( events!.filter((event) => event.event_type == eventType) );
  }

  useEffect( () => {
    const fetchEvents = async () => {
      try{
        const events = await EventsServiceProvider.getEvents();
        setEvents(events);
        
        //filter unique event types
        const eventTypes = events.map((event) => event.event_type);
        setEventTypes([... new Set(eventTypes)]);

        //set filtered as all
        if(!!events) setFilteredEvents(events);
        filterEventsBy(selectedEventType);
      }catch(e : any){
        console.error('Cannot fetch events for tabulator!');
      }

    }

    fetchEvents();

  }, [reload]);

  console.log(eventTypes);

  return (
    <>
      <TabulatorHeader/>
      <div className={styles.TabulatorTitle}>
        <h3>Intramurals 2025</h3>
        <p className={styles.sub_title}>Welcome, {UserServiceProvider.getUser()?.username}</p>
        </div>
      <div className="d-flex flex-column align-items-center w-100">
        <Container>
          <Row>
            <Col className="h-100">
              <Card>
                <Card.Body className="px-4 py-3">
                  {/* Header */}
                  <div className="d-flex flex-row align-items-center mb-3">
                    <Flag size="28" color="#A7080A" className="me-2" />
                    <h4 className="m-0">Events</h4>
                  </div>

                  {/* Tabs */}
                  <div
                    className={`${styles["category-tab"]} d-flex w-100 align-items-center mb-4`}
                  >
                    {eventTypes.map((eventType) => (
                      <div
                        key={eventType}
                        className={`${styles["event-category"]} d-flex flex-grow-1 align-items-center justify-content-center ${
                          selectedEventType == eventType
                            ? styles["event-category-selected"]
                            : ""
                        }`}
                        onClick={() => filterEventsBy(eventType)}
                        style={{ cursor: "pointer" }}
                      >
                        <h6 className="m-2">{eventType}</h6>
                      </div>
                    ))}
                  </div>

                  {/* Event Cards */}
                  <div className="d-flex flex-column w-100">
                    {filteredEvents.map((event) => (
                      <Card
                        key={event.id}
                        className="d-flex w-100 mb-3 shadow-sm"
                        style={{ borderRadius: "12px" }}
                      >
                        <Card.Body className="d-flex justify-content-between align-items-center">
                          <h5 className="mb-0">{event.event_name}</h5>
                          <Button
                            className={styles["open-button"]}
                           onClick={() => navigate(`/tabulator/event/${event.id}`)}
                          >
                            Open
                          </Button>
                        </Card.Body>
                      </Card>
                    ))}

                    {filteredEvents.length === 0 && (
                      <p className="text-muted">No events available.</p>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};
