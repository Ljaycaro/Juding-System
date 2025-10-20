import { Card, CardBody } from "react-bootstrap";
import style from './JudgeManagement.module.css'
import { useEffect, useRef, useState } from "react";
import { Add, CloseCircle } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import type { JudgeInfo } from "./JudgeManagement";
import { MultiCheckboxSelect, type MultiCheckBoxOption, type MultiCheckBoxSelectRef } from "../../../components/MultiCheckboxSelect";


interface EditJudgeFormProp{
    editJudge : JudgeInfo,
    currentJudges : JudgeInfo[],
    setCurrentJudges : Function,
    setEditJudge : Function
}

export const EditJudgeForm = ({currentJudges = [], setCurrentJudges, editJudge, setEditJudge} : EditJudgeFormProp) => {
    const [isModalOpen, setModalOpen] = useState(true);
    const judgeNameRef = useRef<HTMLInputElement>(null);
    const judgeSelectedEventRef = useRef<MultiCheckBoxSelectRef>(undefined);

    const [judgeName, setJudgeName] = useState('');
    const [eventsOptions, setEventsOptions] = useState<MultiCheckBoxOption[]>();

    const _updateJudgeInfo = () => {
        const judgeName = judgeNameRef.current?.value; 
        const judgedEvents = judgeSelectedEventRef.current?.values.flatMap((e)=>e.value); 
        const newJudgeInfo = {name : judgeName, eventIds : judgedEvents, id : editJudge.id} as JudgeInfo;
        setCurrentJudges((prev: JudgeInfo[]) => [...prev.map((judges)=>{if(judges.id == newJudgeInfo.id) return newJudgeInfo; else return judges})]); 
        judgeNameRef.current!.value = ''; judgeSelectedEventRef.current?.clear();
        setEditJudge(undefined);
    }

    useEffect( () => {
        //for testing only...
        const checkedEvents = [
                            { value: "Marista Superstar", label: "Marista Superstar" },
                            { value: "Hiyas ng NDDU", label: "Hiyas ng NDDU" },
                            { value: "Literature Night", label: "Literature Night" },
                            ].map((option)=> ({value : option.value, label : option.label, checked : !!editJudge.eventIds.find((eventId)=>eventId==option.value)} as MultiCheckBoxOption));

        // // //clear stale data
        // if(!!judgeNameRef.current) judgeNameRef.current.value = editJudge.name;
        // if(!!judgeSelectedEventRef.current) judgeSelectedEventRef.current.clear();

        setJudgeName(editJudge.name);
        setEventsOptions(checkedEvents);


    }, [editJudge]);
    return (
        <>
            <Card style={{userSelect: 'none'}} onClick={()=>{if(!isModalOpen) setModalOpen(true)}}>
                <CardBody className="px-4 py-0">
                    <div className="d-flex w-100 h-100 align-items-center justify-content-between ">
                        <div className="d-flex flex-row align-items-center" >
                            <Add size="24" color="#000" className="me-2"/>
                            <h4 className='m-0 my-4'>Edit Judge</h4>
                        </div>
                        {isModalOpen ? <button onClick={ ()=>{setModalOpen(false)} } style={{backgroundColor: 'transparent', border: 'none'}}><CloseCircle size="16" color="#000" /></button> : ''}
                    </div>
                    <div className={`mt-3 ${style['new-judge-form']} ${isModalOpen ? style['new-judge-form-open'] : ''}`}>
                        <div className="mb-3">
                            <p className="my-2" style={{fontSize : '1.15rem'}}>Judge Name</p>
                            <input ref={judgeNameRef} type="text" placeholder="Enter Judge Name" className={style['judge-name-input']} value={judgeName} onChange={(e)=>{setJudgeName(e.target.value)}}/>
                        </div>
                        <p className="my-2" style={{fontSize : '1.15rem'}}>Assign Event</p>

                        <MultiCheckboxSelect options={eventsOptions} 
                        
                        onChange={(values : MultiCheckBoxOption[]) => {console.log(values)}}
                        className="mb-3"
                        ref={judgeSelectedEventRef}/>

                        <RedButton className="mb-4" style={{height : '38px'}} onClick={()=>{_updateJudgeInfo()}}>Update Judge</RedButton>
                    </div>
                </CardBody>
            </Card>
        </>
    );
}
