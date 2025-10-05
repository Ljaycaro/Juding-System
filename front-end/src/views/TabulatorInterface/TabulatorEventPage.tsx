import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { TabulatorJudges } from "./TabulatorJudges";
import { TabulatorCombined } from "./TabulatorCombined";
import { BackButton } from "../../components/BackButton";
import styles from "./TabulatorDashboard.module.css";

type EventData = {
  id: number;
  name: string;
  category: string;
};

export const TabulatorEventPage = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedTab, setSelectedTab] = useState<"judges" | "combined">("judges");
  const [eventData, setEventData] = useState<EventData | null>(null);

  useEffect(() => {
    // Mock events
    const mockEvents: EventData[] = [
      { id: 1, name: "Dramatic Skit", category: "Academic Events" },
      { id: 4, name: "Vocal Solo", category: "Socio-Cultural Events" },
    ];
    const found = mockEvents.find((e) => e.id.toString() === id);
    setEventData(found || { id: 999, name: "Unknown Event", category: "N/A" });
  }, [id]);

  if (!eventData) return <p>Loading...</p>;

  return (
    <div className="p-4">
      {/* Back button */}
      <BackButton />

      {/* Event Title */}
      <h2 className="text-center mt-3" style={{ color: "#A7080A" }}>{eventData.name}</h2>
      <p className="text-center text-muted">{eventData.category}</p>

      {/* Tabs (same style as category tabs) */}
      <div className={`${styles["category-tab"]} d-flex w-100 align-items-center justify-content-center mt-4`}>
        <div
          className={`${styles["event-category"]} d-flex flex-grow-1 align-items-center justify-content-center ${
            selectedTab === "judges" ? styles["event-category-selected"] : ""
          }`}
          onClick={() => setSelectedTab("judges")}
          style={{ cursor: "pointer" }}
        >
          <h6 className="m-2">Judges</h6>
        </div>
        <div
          className={`${styles["event-category"]} d-flex flex-grow-1 align-items-center justify-content-center ${
            selectedTab === "combined" ? styles["event-category-selected"] : ""
          }`}
          onClick={() => setSelectedTab("combined")}
          style={{ cursor: "pointer" }}
        >
          <h6 className="m-2">Combined</h6>
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {selectedTab === "judges" ? (
          <TabulatorJudges eventId={id!} />
        ) : (
          <TabulatorCombined eventId={id!} />
        )}
      </div>
    </div>
  );
};
