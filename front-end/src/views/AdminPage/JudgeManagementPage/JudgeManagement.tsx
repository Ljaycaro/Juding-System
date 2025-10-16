
import { Edit, People, Trash } from 'iconsax-reactjs';
import { BackButton } from '../../../components/BackButton';
import { Header } from '../../../components/Header';
import style from './JudgeManagement.module.css'
import { Card, CardBody, CardHeader, Col, Container, Row, Spinner } from 'react-bootstrap';
import { NewJudgeForm } from './NewJudgeForm';
import { useEffect, useRef, useState } from 'react';
import { EditJudgeForm } from './EditJudgeForm';
import type { JudgeEventModel, JudgeModel } from '../../../models/JudgeModels';
import { JudgeServiceProvider } from '../../../api/JudgeServiceProvider';
import type { IEventModel } from '../../../models/EventModels';
import { EventsServiceProvider } from '../../../api/EventsServiceProvider';
import { div } from 'framer-motion/client';
import axios from 'axios';

export interface JudgedEvent {
    judge_id : number,
    event_id : number
}

export const JudgeManagement = () => {
    const generatedJudgeCountRef = useRef<number>(0);
    const [judgeInfos, setJudgeInfos] = useState<JudgeModel[]>([]);
    const [editJudge, setEditJudge] = useState<JudgeModel | undefined>(undefined);
    const [events, setEvents] = useState<IEventModel[]>([]);
    const [loadingJudges, setLoadingJudges] = useState(true);    
    const [judgedEvents, setJudgedEvents] = useState<JudgedEvent[]>([]);

    const fetchJudge = async () => {
      try{
        const judges = await JudgeServiceProvider.getJudges();
        setJudgeInfos(judges);


        //retrieve events already judged by the Judges
        const events = (await Promise.all(
            judges.map(async (judge) => {
                const events = await JudgeServiceProvider.getJudgeFinalizedEvents(judge.id);

                return events.flat();
            })
        )).flat() as JudgedEvent[];

        console.log(events);
        setJudgedEvents(events);

      }catch( e : any) {
        console.error(e);
      }

      setLoadingJudges(false)
    }

    const fetchEvents = async () => {
      try{
        const events = await EventsServiceProvider.getEvents();

        setEvents(events);
      }catch( e : any) {
        console.error(e);
      }
    }

    const _onDeleteJudge = async (judge : JudgeModel) => {
      //setJudgeInfos((prev : JudgeModel[])=>[...prev.filter((value, idx)=>idx !== index)])}

      try{

        const jE = judgedEvents.filter( (events) => events.judge_id == judge.id);

        if(jE.length > 0) throw new Error('Cannot delete judge, already has judged events!')

        const response = JudgeServiceProvider.deleteJudge(judge.id);
        fetchJudge();
      }catch( e : any){
        console.log(e.message);
        alert(e.message);
      }
    }

    useEffect( () => {
        console.log(editJudge)
        fetchEvents();
        fetchJudge();

        
    }, [editJudge]);

    const onAddedJudge = async () => {
      await fetchJudge();
    }

    return (
        <>
            <Header>
                <BackButton/>
            </Header>

            <div className="d-flex w-100 flex-column align-items-center">
                <div className="w-100 d-flex justify-content-center">
                    <h1 className='my-5 bold'>Judge Management</h1>
                </div>
                <Container>
                    <Row>
                        <Col xs={8} className='h-100'>
                            <Card>
                                <CardBody className='px-4 py-0'>
                                    <div className="d-flex flex-row w-100">
                                        <People size="32" color="#000" className='me-3 my-4'/>
                                        <h4 className='my-4'>Registered Judges ({judgeInfos.length})</h4>
                                            
                                    </div>
                                    {loadingJudges ? <div><p>Loading judges...</p></div> : 
                                    <div className={style['judge-list']}>
                                        {
                                            judgeInfos?.map( (judgeInfo)=>{
                                                
                                                return (
                                                    <>
                                                        <JudgeItem name={judgeInfo.name} events={judgeInfo.event_ids} onEdit={() => { console.log(`Editing ${judgeInfo.id}`); setEditJudge(judgeInfo); } } onDelete={() => { _onDeleteJudge(judgeInfo); } } judge_code={judgeInfo.judge_code}></JudgeItem>
                                                    </>
                                                )
                                      
                                            })
                                        }
                                    </div>}
                                </CardBody>
                            </Card>
                        </Col>
                        <Col xs={4} className='h-100'>
                            { !!editJudge ? <EditJudgeForm editJudge={editJudge} setEditJudge={setEditJudge} currentJudges={judgeInfos} setCurrentJudges={setJudgeInfos} events={events} judgedEvents={judgedEvents}/> : <NewJudgeForm setCurrentJudges={setJudgeInfos} currentJudges={judgeInfos} judgeGenerateCountRef={generatedJudgeCountRef} onAdded={onAddedJudge}/>}
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    );
}

interface JudgeItemProp{
    name : string,
    events : string[],
    onEdit : Function,
    onDelete : Function,
    judge_code : string
}

const JudgeItem = (judgeDetail : JudgeItemProp) => {
    return (
        <>
            <Card className='my-3' style={{borderRadius : '12px'}}>
                <CardHeader className='d-flex justify-content-between align-items-center' style={{backgroundColor: '#F9F9F9', borderBottom: 'initial', borderRadius : '12px'}}>
                    <h4 className='m-2'>{judgeDetail.name}</h4>
                    {/* <p className='m-0'>
                        {judgeDetail.events.join(', ')}
                    </p> */}
                    <div>
                      <p className='m-0'>Access Code: <b>{judgeDetail.judge_code}</b></p>
                    </div>
                    <div className="d-flex flex-row">
                        <Card className='p-1 mx-1' onClick={()=>{judgeDetail.onEdit()}}>
                            <Edit size="16" color="#000"/>
                        </Card>
                        <Card className='p-1 mx-1' onClick={()=>{judgeDetail.onDelete()}}>
                            <Trash size="16" color="#A7080A"/>
                        </Card>
                    </div>
                </CardHeader>
            </Card>
        </>
    );
}
