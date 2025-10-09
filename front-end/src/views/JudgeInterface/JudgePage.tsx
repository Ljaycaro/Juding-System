
import { CalendarAdd, People, Ranking, TickCircle } from "iconsax-reactjs";
import { Card } from "../../components/Card";
import { JudgeHeader } from "./JudgeHeader";
import styles from "./JudgePage.module.css";
import { RedButton } from "../../components/RedButton";
import { BorderedCard } from "../../components/BorderedCard";
import { EventStatusButton } from "../../components/EventStatusButton";
import { useEffect, useState } from "react";
import { JudgeEventStatus, type JudgeEventModel } from "../../models/JudgeModels";
import { useNavigate } from "react-router-dom";
import { JudgeServiceProvider } from "../../api/JudgeServiceProvider";
import type { IEventModel } from "../../models/EventModels";


export const JudgePage = () => {

    const [judgeEvents, setJudgeEvents] = useState<IEventModel[]>([]);
    const navigator = useNavigate();

    useEffect( () => {
        const _fetchJudgeEvents = async () => {

            // //sample data
            // const events = [
                
            //     {
            //         event_title : 'Marista Superstart',
            //         event_date : 'September 21, 2025',
            //         event_status : JudgeEventStatus.ONGOING,
            //     },
            //     {
            //         event_title : 'Battle of the Bands', 
            //         event_date : 'September 21, 2025',
            //         event_status : JudgeEventStatus.UPCOMING,
            //     },
            //     {
            //         event_title : 'Vocal Solo',
            //         event_date : 'September 21, 2025',
            //         event_status : JudgeEventStatus.DONE,
            //     },
            //     {
            //         event_title : 'Narrative Duet', 
            //         event_date : 'September 21, 2025',
            //         event_status : JudgeEventStatus.DONE,
            //     }
            // ] as JudgeEventModel[];

            try{
                const events = await JudgeServiceProvider.getEvents(JudgeServiceProvider.getJudgeInfo().id);
                //setJudgeEvents(events);
            }catch(e : any){
                console.error(e.message);
            }

            
        }

        _fetchJudgeEvents();
    }, [])

    return (
        <>
            <JudgeHeader/>
            <div className={styles.adminPage}>
                <h1 className="m-0">Intramurals 2025</h1>
                <p className={styles.sub_title}>Welcome, Ken!</p>
                
                <div className="px-3">
                    <div className="d-flex w-100">
                        <BorderedCard className="w-100 me-3 d-flex flex-row align-items-center p-3">
                            <People size="44" className="me-3" color="#A7080A"/>
                            <div className="d-flex align-items-start flex-column">
                                <h2 className="m-0">4</h2>
                                <p className={styles.card_subtext}>Total Teams</p>
                            </div>
                        </BorderedCard>
                        <BorderedCard className="w-100 ms-3 d-flex flex-row align-items-center p-3">
                            <Ranking size="44" className="me-3" color="#A7080A"/>
                            <div className="d-flex align-items-start flex-column">
                                <h2>4</h2>
                                <h6 className={styles.card_subtext}>Scored Events</h6>
                            </div>
                        </BorderedCard>
                    </div>
                    <div className="d-flex w-100 my-4">
                        <h5>Events to Judge</h5>
                    </div>

                    {/** Events to judge container **/}

                    {judgeEvents?.map( (event) => 
                        {
                            let buttonText = '';
                            if(event.event_status == JudgeEventStatus.UPCOMING) buttonText = 'Upcoming';
                            if(event.event_status == JudgeEventStatus.ONGOING) buttonText = 'Judge';
                            if(event.event_status == JudgeEventStatus.DONE) buttonText = 'View';


                            return (
                                <>
                                    <BorderedCard darken={event.event_status == JudgeEventStatus.DONE} className={`w-100  d-flex flex-row align-items-center justify-content-between p-3 mb-4`}>
                                        <div className="d-flex flex-row align-items-center">
                                            {event.event_status == JudgeEventStatus.DONE ? <TickCircle size="20" color="#27C840" className="me-2"></TickCircle>  : ''}
                                            <div className="d-flex flex-column">
                                                <div className="d-flex">
                                                    <h6 className="m-0">{event.event_title}</h6>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <CalendarAdd size="16" color="#AAA" className="me-2"/><p className={styles.card_subtext}>{event.event_date}</p>
                                                </div>
                                            </div> 
                                        </div>
                                        <div >
                                            <EventStatusButton onClick={()=>{if(event.event_status != JudgeEventStatus.UPCOMING)navigator('/judge/event/' + event.event_id)}} className="px-4 py-1" eventStatus={event.event_status}>{buttonText}</EventStatusButton>
                                        </div>
                                    </BorderedCard>
                                </>
                            );
                        }
                    )}
                </div>
            </div>
        </>
    );
}