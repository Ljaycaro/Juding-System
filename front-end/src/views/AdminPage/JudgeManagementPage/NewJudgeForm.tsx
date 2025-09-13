import { Card, CardBody } from "react-bootstrap";
import style from './JudgeManagement.module.css'
import { useRef, useState, type RefObject } from "react";
import { Add, CloseCircle } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import type { JudgeInfo } from "./JudgeManagement";
import { MultiCheckboxSelect, type MultiCheckBoxOption, type MultiCheckBoxSelectRef } from "../../../components/MultiCheckboxSelect";


interface NewJudgeFormProp{
    currentJudges : JudgeInfo[],
    setCurrentJudges : Function,
    judgeGenerateCountRef : RefObject<number>
}

export const NewJudgeForm = ({currentJudges = [], setCurrentJudges, judgeGenerateCountRef} : NewJudgeFormProp) => {
    const [isModalOpen, setModalOpen] = useState(false);
    const judgeNameRef = useRef<HTMLInputElement>(null);
    const judgeSelectedEventRef = useRef<MultiCheckBoxSelectRef>(undefined);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
    return (
        <>
            <Card style={{userSelect: 'none'}} onClick={()=>{if(!isModalOpen) setModalOpen(true)}}>
                <CardBody className="px-4 py-0">
                    <div className="d-flex w-100 h-100 align-items-center justify-content-between ">
                        <div className="d-flex flex-row align-items-center" >
                            <Add size="24" color="#000" className="me-2"/>
                            <h4 className='m-0 my-4'>Add New Judge</h4>
                        </div>
                        {isModalOpen ? <button onClick={ ()=>{setModalOpen(false)} } style={{backgroundColor: 'transparent', border: 'none'}}><CloseCircle size="16" color="#000" /></button> : ''}
                    </div>
                    <div className={`mt-3 ${style['new-judge-form']} ${isModalOpen ? style['new-judge-form-open'] : ''}`}>
                        <div className="mb-3">
                            <p className="my-2" style={{fontSize : '1.15rem'}}>Judge Name</p>
                            <input ref={judgeNameRef} type="text" placeholder="Enter Judge Name" className={style['judge-name-input']}/>
                        </div>
                        <p className="my-2" style={{fontSize : '1.15rem'}}>Assign Event</p>
                        
                        <MultiCheckboxSelect options={[
                            { value: "Marista Superstar", label: "Marista Superstar" },
                            { value: "Hiyas ng NDDU", label: "Hiyas ng NDDU" },
                            { value: "Literature Night", label: "Literature Night" },
                        ]} 
                        
                        onChange={(values : MultiCheckBoxOption[]) => {console.log(values)}}
                        className="mb-3"
                        ref={judgeSelectedEventRef}
                        forceClose = {!isModalOpen}/>

                        {errorMessage && (
                            <div className="alert alert-danger mb-3" role="alert">
                                {errorMessage}
                            </div>
                            )}
                        <RedButton className="mb-4" style={{height : '38px'}} 
                        onClick={()=>{const judgeName = judgeNameRef.current?.value; 
                        const judgedEvents = judgeSelectedEventRef.current?.values.flatMap((e)=>e.value); 
                        // validation


                        <RedButton className="mb-4" style={{height : '38px'}} onClick={()=>{const judgeName = judgeNameRef.current?.value; const judgedEvents = judgeSelectedEventRef.current?.values.flatMap((e)=>e.value); const judgeId = judgeGenerateCountRef.current; setCurrentJudges((prev: JudgeInfo[]) => [...prev, {name : judgeName, eventIds : judgedEvents, id : judgeId}]); judgeNameRef.current!.value = ''; judgeSelectedEventRef.current?.clear(); judgeGenerateCountRef.current++}  }>Add Judge</RedButton>

                        if (judgeName?.trim() === ""){
                            setErrorMessage("Please enter a judge name.");
                            return;
                        }
                        if (judgedEvents.length === 0){
                            setErrorMessage("Please select at least one event.");
                            return;
                        }
                        setErrorMessage(null);

                        setCurrentJudges((prev: JudgeInfo[]) => [...prev, {name : judgeName, eventIds : judgedEvents}]); 
                        judgeNameRef.current!.value = '';
                        judgeSelectedEventRef.current?.clear();}  }>
                            
                        
                        Add Judge</RedButton>

                    </div>
                </CardBody>
            </Card>
        </>
    );
}
