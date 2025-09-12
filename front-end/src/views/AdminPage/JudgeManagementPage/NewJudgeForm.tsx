import { Card, CardBody } from "react-bootstrap";
import style from './JudgeManagement.module.css'
import { useRef, useState } from "react";
import { Add, CloseCircle } from "iconsax-reactjs";
import Select from "../../../components/Select";
import { RedButton } from "../../../components/RedButton";
import type { JudgeInfo } from "./JudgeManagement";


interface NewJudgeFormProp{
    currentJudges : JudgeInfo[],
    setCurrentJudges : Function
}

export const NewJudgeForm = ({currentJudges = [], setCurrentJudges} : NewJudgeFormProp) => {
    const [isModalOpen, setModalOpen] = useState(false);
    const judgeNameRef = useRef<HTMLInputElement>(null);
    const judgeSelectedEventRef = useRef<HTMLSelectElement>(null);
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
                        
                        <Select
                            className="mb-3"
                            ref={judgeSelectedEventRef}
                            options={[
                                { value: "Marista Superstar", label: "Marista Superstar" },
                                { value: "Hiyas ng NDDU", label: "Hiyas ng NDDU" },
                                { value: "Literature Night", label: "Literature Night" },
                            ]}
                        />

                        <RedButton className="mb-4" style={{height : '38px'}} onClick={()=>{const judgeName = judgeNameRef.current?.value; const judgeEvent = judgeSelectedEventRef.current?.value; setCurrentJudges((prev: JudgeInfo[]) => [...prev, {name : judgeName, eventId : judgeEvent} ]); judgeNameRef.current!.value = ''} }>Add Judge</RedButton>
                    </div>
                </CardBody>
            </Card>
        </>
    );
}
