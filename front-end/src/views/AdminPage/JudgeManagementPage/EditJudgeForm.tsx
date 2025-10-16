// src/views/AdminPage/JudgeManagementPage/EditJudgeForm.tsx
import { Card, CardBody } from "react-bootstrap";
import style from "./JudgeManagement.module.css";
import { useEffect, useRef, useState } from "react";
import { Add, CloseCircle } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import {
  MultiCheckboxSelect,
  type MultiCheckBoxOption,
  type MultiCheckBoxSelectRef,
} from "../../../components/MultiCheckboxSelect";
import { EventsServiceProvider } from "../../../api/EventsServiceProvider";
import { JudgeServiceProvider } from "../../../api/JudgeServiceProvider";
import type { IEventModel } from "../../../models/EventModels";
import type { JudgeModel } from "../../../models/JudgeModels";
import type { JudgedEvent } from "./JudgeManagement";

interface EditJudgeFormProp {
  editJudge: JudgeModel;
  currentJudges: JudgeModel[];
  setCurrentJudges: Function;
  setEditJudge: Function;
  onUpdated?: () => void;
  events : IEventModel[],
  judgedEvents : JudgedEvent[]
}

export const EditJudgeForm = ({ setCurrentJudges, editJudge, setEditJudge, onUpdated , events, judgedEvents}: EditJudgeFormProp) => {
  const [isModalOpen, setModalOpen] = useState(true);
  const judgeSelectedEventRef = useRef<MultiCheckBoxSelectRef | undefined>(undefined);

  const [judgeName, setJudgeName] = useState("");
  //const [allEvents, setAllEvents] = useState<IEventModel[]>([]);
  
  const [selectedEventIds, setSelectedEventIds] = useState<string[]>([]);
  const [eventOptions, setEventOptions] = useState<MultiCheckBoxOption[]>([]);

  useEffect(() => {
    setJudgeName(editJudge.name ?? "");
    setSelectedEventIds(editJudge.event_ids);
    

    const dropdownOptions = events.map( (e) => ({
      value: e.id?.toString(),
      label: e.event_name,  
      checked: !!editJudge.event_ids.find( (event) => event == e.id!.toString()),
      disabled : !!judgedEvents.find((event) => e.id == event.event_id && editJudge.id == event.judge_id) 
    } as MultiCheckBoxOption));

    setEventOptions(dropdownOptions);

    // setEventOptions(events.map((e) => ({
    //   label : e.event_name,
    //   value : e.id!.toString(),
    //   checked: editJudge.event_ids.find( (event) => event == e.id!.toString()),
    // } as MultiCheckBoxOption)))

    // const fetchEvents = async () => {
    //   try {
    //     //const evs = await EventsServiceProvider.getEvents();
    //     //setAllEvents(evs);

    //     setEventOptions(evs.map((ev) => ({
    //       label : ev.event_name,
    //       value : ev.id!.toString(),
    //       checked: editJudge.event_ids.find( (e) => e == ev.id!.toString()),
    //     } as MultiCheckBoxOption)))
    //   } catch (e) {
    //     console.error("Failed to load events for edit form", e);
    //   }
    // };
    // fetchEvents();
  }, [editJudge, events]);

  const _updateJudgeModel = async () => {
    if (!judgeName.trim()) return;

    try {
      await JudgeServiceProvider.updateJudge(editJudge.id, {
        name: judgeName,
        event_ids: selectedEventIds ?? []
      });

      // const normalizedEventIds = Array.isArray(updatedJudge.event_ids) ? updatedJudge.event_ids.map((e: any) => String(e)) : [];

      // const newJudgeModel: JudgeModel = {
      //   id: updatedJudge.id,
      //   name: updatedJudge.name,
      //   event_ids: normalizedEventIds,
      //   judge_code: updatedJudge.judge_code,
      // };

      // setCurrentJudges((prev: JudgeModel[]) =>
      //   prev.map(j => (j.id === newJudgeModel.id ? newJudgeModel : j))
      // );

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
            <button onClick={() => { setModalOpen(false); setEditJudge(null) }} style={{ backgroundColor: "transparent", border: "none" }}>
              <CloseCircle size="16" color="#000" onClick={()=>{}}/>
            </button>
          ) : null}
        </div>

        <div className={`mt-3 ${style["new-judge-form"]} ${isModalOpen ? style["new-judge-form-open"] : ""}`}>
          <div className="mb-3">
            <p className="my-2" style={{ fontSize: "1.15rem" }}>Judge Name</p>
            <input type="text" placeholder="Enter Judge Name" className={style["judge-name-input"]} value={judgeName} onChange={(e) => setJudgeName(e.target.value)} />
          </div>

          <p className="my-2" style={{ fontSize: "1.15rem" }}>Assign Event</p>

          <MultiCheckboxSelect options={eventOptions} onChange={(e) => {
            setSelectedEventIds(e.map((id) => id.value))
          }} />
          <RedButton className="my-2 mb-4" style={{ height: "38px" }} onClick={_updateJudgeModel}>Update Judge</RedButton>
        </div>
      </CardBody>
    </Card>
  );
};
