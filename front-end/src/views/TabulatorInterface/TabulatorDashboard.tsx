import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { TabulatorHeader } from "./TabulatorHeader";
import { Flag } from "iconsax-reactjs";
import styles from "./TabulatorDashboard.module.css";

type Event = {
  eventName: string;
  category: string;
};

export const TabulatorDashboard = () => {
  const _eventCategories = [
    "Academic Events",
    "Socio-Cultural Events",
    "Sport Events",
    "Hiyas ng NDDU",
  ];

  const [selectedCategory, setSelectedCategory] = useState<string>(
    _eventCategories[0]
  );

  const [events, setEvents] = useState<Event[]>([
    // Placeholder static data
    { eventName: "Dramatic Skit", category: "Academic Events" },
    { eventName: "Campus Patrol", category: "Academic Events" },
    { eventName: "Mass Dance", category: "Socio-Cultural Events" },
    { eventName: "Vocal Solo", category: "Socio-Cultural Events" },
    { eventName: "Marista Superstar", category: "Socio-Cultural Events" },
  ]);

  //  Placeholder API fetch (commented out until backend is ready)
  /*
  useEffect(() => {
    fetch("http://your-laravel-backend.test/api/events")
      .then((res) => res.json())
      .then((data) => {
        // Make sure your backend returns data in the format:
        // [{ eventName: "Dramatic Skit", category: "Academic Events" }, ...]
        setEvents(data);
      })
      .catch((err) => console.error("Error fetching events:", err));
  }, []);
  */

  const filteredEvents = events.filter(
    (ev) => ev.category === selectedCategory
  );

  return (
    <>
      <TabulatorHeader />

      <div className="d-flex w-100 flex-column align-items-center mt-4">
        <h1 style={{fontWeight: 'bold', marginBottom: '0.25rem'}}>Intramurals 2025</h1>
        <p className={styles.sub_title}>Welcome, Jade</p>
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
                    {_eventCategories.map((eventCategory) => (
                      <div
                        key={eventCategory}
                        className={`${styles["event-category"]} d-flex flex-grow-1 align-items-center justify-content-center ${
                          selectedCategory === eventCategory
                            ? styles["event-category-selected"]
                            : ""
                        }`}
                        onClick={() => setSelectedCategory(eventCategory)}
                        style={{ cursor: "pointer" }}
                      >
                        <h6 className="m-2">{eventCategory}</h6>
                      </div>
                    ))}
                  </div>

                  {/* Event Cards */}
                  <div className="d-flex flex-column w-100">
                    {filteredEvents.map((event, index) => (
                      <Card
                        key={index}
                        className="d-flex w-100 mb-3 shadow-sm"
                        style={{ borderRadius: "12px" }}
                      >
                        <Card.Body className="d-flex justify-content-between align-items-center">
                          <h5 className="mb-0">{event.eventName}</h5>
                          <Button
                            className={styles["open-button"]}
                            onClick={() => {
                              //  Hook in modal/overlay component here
                              console.log("Open", event.eventName);
                            }}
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
