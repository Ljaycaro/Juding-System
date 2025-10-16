import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { TabulatorJudges } from "./TabulatorJudges";
import { TabulatorCombined } from "./TabulatorCombined";
import { BackButton } from "../../components/BackButton";
import styles from "./TabulatorDashboard.module.css";
import type { IEventCriteriaModel, IEventModel } from "../../models/EventModels";
import { EventsServiceProvider } from "../../api/EventsServiceProvider";
import type { JudgeEventModel, JudgeModel } from "../../models/JudgeModels";
import { JudgeServiceProvider } from "../../api/JudgeServiceProvider";
import type { ITeamModel } from "../../models/TeamModels";
import { TeamsServiceProvider } from "../../api/TeamsServiceProvider";
import { useTabulateJudgesScores } from "../../hooks/useTabulateJudgesScores";
import { p } from "framer-motion/client";
import { useAutoRequest } from "../../hooks/useAutoRequest";

export const TabulatorEventPage = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedTab, setSelectedTab] = useState<"judges" | "combined">("judges");
  const {event, teams, judges, eventCriteria, judgeEventScores, loading, error} = useTabulateJudgesScores(id);
  const navigator = useNavigate();
  

  useEffect(() => {
    if(!id) navigator(-1);
  }, [id]);

  if(!!error) return (<p>{error}</p>)

  if(loading) return (<p>Loading...</p>)
  

  return (
    
    <div className="p-4">
      
      {/* Back button */}
      <BackButton />

      {/* Event Title */}
      <h2 className="text-center mt-3" style={{ color: "#A7080A" }}>{event.event_name}</h2>
      <p className="text-center text-muted"><b>{event.event_level}</b></p>
      <p className="text-center text-muted">{event.event_type}</p>
      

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
          <TabulatorJudges event={event} judges={judges} teams={teams} eventCriteria={eventCriteria} judgeEventScores={judgeEventScores} />
        ) : (
          <TabulatorCombined event={event} judges={judges} teams={teams} eventCriteria={eventCriteria} judgeEventScores={judgeEventScores} />
        )}


      </div>
    </div>
  )
};
