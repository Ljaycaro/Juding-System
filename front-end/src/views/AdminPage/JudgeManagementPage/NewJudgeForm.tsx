// src/views/AdminPage/JudgeManagementPage/NewJudgeForm.tsx
import { Card, CardBody } from "react-bootstrap";
import style from "./JudgeManagement.module.css";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Add, CloseCircle } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import {
  MultiCheckboxSelect,
  type MultiCheckBoxOption,
  type MultiCheckBoxSelectRef,
} from "../../../components/MultiCheckboxSelect";
import type { IEventModel } from "../../../models/EventModels";
import { EventsServiceProvider } from "../../../api/EventsServiceProvider";
import { JudgeServiceProvider } from "../../../api/JudgeServiceProvider";
import type { JudgeModel } from "../../../models/JudgeModels";

interface NewJudgeFormProp {
  currentJudges: JudgeModel[];
  setCurrentJudges: Function;
  judgeGenerateCountRef: RefObject<number>;
  onAdded?: () => void; // optional callback
}

export const NewJudgeForm = ({ setCurrentJudges, judgeGenerateCountRef, onAdded }: NewJudgeFormProp) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const judgeNameRef = useRef<HTMLInputElement>(null);
  const judgeSelectedEventRef = useRef<MultiCheckBoxSelectRef | undefined>(undefined);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [events, setEvents] = useState<IEventModel[]>([]);
  const [eventOptions, setEventOptions] = useState<MultiCheckBoxOption[]>([]);
  const [selectedEventIds, setSelectedEventIds] = useState<string[]>([]);

  // const getEvents = async () => {
  //   const events = await EventsServiceProvider.getEvents();

  //   return events.map( (e) => ({
  //     value: e.id?.toString(),
  //     label: e.event_name,
  //   } as MultiCheckBoxOption));
  // } 

  const _addNewJudge = async () => {
    const judgeName = judgeNameRef.current?.value?.trim();
    if (!judgeName) {
      setErrorMessage("Please enter a judge name.");
      return;
    }
    if (selectedEventIds.length === 0) {
      setErrorMessage("Please select at least one event.");
      return;
    }
    setErrorMessage(null);

    try {
      const newJudge = await JudgeServiceProvider.createJudge({
        name: judgeName,
        event_ids: selectedEventIds,
      });

      const normalizedEventIds = Array.isArray(newJudge.event_ids) ? newJudge.event_ids.map((e: any) => String(e)) : [];

      setCurrentJudges((prev: JudgeModel[]) => [
        ...prev,
        {
          id: newJudge.id,
          name: newJudge.name,
          eventIds: normalizedEventIds,
          judgeCode: newJudge.judge_code,
        },
      ]);

      if (judgeNameRef.current) judgeNameRef.current.value = "";
      setSelectedEventIds([]);
      //setEventOptions([])
      judgeSelectedEventRef.current?.clear();
      judgeGenerateCountRef.current!++;

      onAdded?.();
    } catch (e) {
      console.error("Error adding judge", e);
      setErrorMessage("Failed to add judge. Please try again.");
    }
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const evs = await EventsServiceProvider.getEvents();
        setEvents(evs);

        
        const dropdownOptions = evs.map( (e) => ({
          value: e.id?.toString(),
          label: e.event_name,  
        } as MultiCheckBoxOption));

        console.log(dropdownOptions);

        setEventOptions(dropdownOptions)
      } catch (e: any) {
        console.error("Failed to load events", e);
      }
    };
    fetchEvents();
  }, []);

  return (
    <Card style={{ userSelect: "none" }} onClick={() => { if (!isModalOpen) setModalOpen(true); }}>
      <CardBody className="px-4 py-0">
        <div className="d-flex w-100 h-100 align-items-center justify-content-between ">
          <div className="d-flex flex-row align-items-center">
            <Add size="24" color="#000" className="me-2" />
            <h4 className="m-0 my-4">Add New Judge</h4>
          </div>
          {isModalOpen ? (
            <button onClick={() => setModalOpen(false)} style={{ backgroundColor: "transparent", border: "none" }}>
              <CloseCircle size="16" color="#000" />
            </button>
          ) : null}
        </div>

        <div className={`mt-3 ${style["new-judge-form"]} ${isModalOpen ? style["new-judge-form-open"] : ""}`}>
          <div className="mb-3">
            <p className="my-2" style={{ fontSize: "1.15rem" }}>Judge Name</p>
            <input ref={judgeNameRef} type="text" placeholder="Enter Judge Name" className={style["judge-name-input"]} />
          </div>

          <p className="my-2" style={{ fontSize: "1.15rem" }}>Assign Event</p>

          {/* <MultiCheckboxSelect
            options={optionsForSelect}
            value={selectedEventIds}
            onChange={(values: MultiCheckBoxOption[]) => setSelectedEventIds(values.map(v => String(v.value)))}
            className="mb-3"
            ref={judgeSelectedEventRef}
          /> */}

          <MultiCheckboxSelect options={eventOptions} onChange={(e) => {
            setSelectedEventIds(e.map((id) => id.value))
          }} ref={judgeSelectedEventRef}/>

          {errorMessage && <div className="alert alert-danger mb-3 my-2" role="alert">{errorMessage}</div>}

          <RedButton className="my-2 mb-4 " style={{ height: "38px" }} onClick={_addNewJudge}>Add Judge</RedButton>
        </div>
      </CardBody>
    </Card>
  );
};
