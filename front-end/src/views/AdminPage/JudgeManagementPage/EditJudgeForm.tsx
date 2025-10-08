// src/views/AdminPage/JudgeManagementPage/EditJudgeForm.tsx
import { Card, CardBody } from "react-bootstrap";
import style from "./JudgeManagement.module.css";
import { useEffect, useRef, useState } from "react";
import { Add, CloseCircle } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import type { JudgeInfo } from "./JudgeManagement";
import {
  MultiCheckboxSelect,
  type MultiCheckBoxOption,
  type MultiCheckBoxSelectRef,
} from "../../../components/MultiCheckboxSelect";
import { EventsServiceProvider } from "../../../api/EventsServiceProvider";
import { JudgeServiceProvider } from "../../../api/JudgeServiceProvider";
import type { IEventModel } from "../../../models/EventModels";

interface EditJudgeFormProp {
  editJudge: JudgeInfo;
  currentJudges: JudgeInfo[];
  setCurrentJudges: Function;
  setEditJudge: Function;
  onUpdated?: () => void;
}

export const EditJudgeForm = ({ setCurrentJudges, editJudge, setEditJudge, onUpdated }: EditJudgeFormProp) => {
  const [isModalOpen, setModalOpen] = useState(true);
  const judgeSelectedEventRef = useRef<MultiCheckBoxSelectRef>(null);

  const [judgeName, setJudgeName] = useState("");
  const [allEvents, setAllEvents] = useState<IEventModel[]>([]);
  const [selectedEventIds, setSelectedEventIds] = useState<string[]>([]);

  const optionsForSelect: MultiCheckBoxOption[] = allEvents.map(ev => ({
    value: String(ev.id),
    label: ev.event_name,
    checked: selectedEventIds.includes(String(ev.id)),
  }));

  useEffect(() => {
    setJudgeName(editJudge.name ?? "");
    setSelectedEventIds((editJudge.eventIds ?? []).map(e => String(e)));

    const fetchEvents = async () => {
      try {
        const evs = await EventsServiceProvider.getEvents();
        setAllEvents(evs || []);
      } catch (e) {
        console.error("Failed to load events for edit form", e);
      }
    };
    fetchEvents();
  }, [editJudge]);

  const _updateJudgeInfo = async () => {
    if (!judgeName.trim()) return;

    try {
      const updatedJudge = await JudgeServiceProvider.updateJudge(editJudge.id, {
        name: judgeName,
        event_ids: selectedEventIds,
      });

      const normalizedEventIds = Array.isArray(updatedJudge.event_ids) ? updatedJudge.event_ids.map((e: any) => String(e)) : [];

      const newJudgeInfo: JudgeInfo = {
        id: updatedJudge.id,
        name: updatedJudge.name,
        eventIds: normalizedEventIds,
        judgeCode: updatedJudge.judge_code,
      };

      setCurrentJudges((prev: JudgeInfo[]) =>
        prev.map(j => (j.id === newJudgeInfo.id ? newJudgeInfo : j))
      );

      judgeSelectedEventRef.current?.clear?.();
      setEditJudge(undefined);

      onUpdated?.();
    } catch (e) {
      console.error("Error updating judge", e);
    }
  };

  return (
    <Card style={{ userSelect: "none" }} onClick={() => { if (!isModalOpen) setModalOpen(true); }}>
      <CardBody className="px-4 py-0">
        <div className="d-flex w-100 h-100 align-items-center justify-content-between ">
          <div className="d-flex flex-row align-items-center">
            <Add size="24" color="#000" className="me-2" />
            <h4 className="m-0 my-4">Edit Judge</h4>
          </div>
          {isModalOpen ? (
            <button onClick={() => { setModalOpen(false); }} style={{ backgroundColor: "transparent", border: "none" }}>
              <CloseCircle size="16" color="#000" />
            </button>
          ) : null}
        </div>

        <div className={`mt-3 ${style["new-judge-form"]} ${isModalOpen ? style["new-judge-form-open"] : ""}`}>
          <div className="mb-3">
            <p className="my-2" style={{ fontSize: "1.15rem" }}>Judge Name</p>
            <input type="text" placeholder="Enter Judge Name" className={style["judge-name-input"]} value={judgeName} onChange={(e) => setJudgeName(e.target.value)} />
          </div>

          <p className="my-2" style={{ fontSize: "1.15rem" }}>Assign Event</p>

          <MultiCheckboxSelect
            options={optionsForSelect}
            value={selectedEventIds}
            onChange={(values: MultiCheckBoxOption[]) => setSelectedEventIds(values.map(v => String(v.value)))}
            className="mb-3"
            ref={judgeSelectedEventRef}
          />

          <RedButton className="mb-4" style={{ height: "38px" }} onClick={_updateJudgeInfo}>Update Judge</RedButton>
        </div>
      </CardBody>
    </Card>
  );
};
