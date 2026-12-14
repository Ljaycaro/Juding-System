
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
import { TeamsServiceProvider } from "../../api/TeamsServiceProvider";
import { UserServiceProvider } from "../../api/UserServiceProvider";
import { useAutoRequest } from "../../hooks/useAutoRequest";


export const JudgePage = () => {

    const [judgeEvents, setJudgeEvents] = useState<JudgeEventModel[]>([]);
    const [totalTeams, setTotalTeams] = useState(0);
    const [totalScoredEvents, setTotalScoredEvents] = useState(0);
    const navigator = useNavigate();
    const {reload} = useAutoRequest(3000);

    useEffect( () => {
        const _fetchJudgeEvents = async () => {

            try{
                const events = await JudgeServiceProvider.getEvents(JudgeServiceProvider.getJudgeInfo().id);

                setTotalScoredEvents(events.filter((event) => event.submitted == true).length)

                setJudgeEvents(events);
            }catch(e : any){
                console.error(e.message);
            }
        }

        const getTotalTeams = async () => {
            try{
                const teams = (await TeamsServiceProvider.getAllTeams()).length;
                setTotalTeams(teams);
            }catch(e : any){
                console.error(e.message);
            }
        }



        _fetchJudgeEvents();
        getTotalTeams();
    }, [reload])

    return (
        <>
            <JudgeHeader/>
            <div className={styles.adminPage}>
                <h1 className="m-0">Intramurals 2025</h1>
                <p className={styles.sub_title}>Welcome, {JudgeServiceProvider.getJudgeInfo().name}!</p>
                
                <div className="px-3">
                    <div className="d-flex w-100">
                        <BorderedCard className="w-100 me-3 d-flex flex-row align-items-center p-3">
                            <People size="44" className="me-3" color="#A7080A"/>
                            <div className="d-flex align-items-start flex-column">
                                <h2 className="m-0">{totalTeams}</h2>
                                <p className={styles.card_subtext}>Total Teams</p>
                            </div>
                        </BorderedCard>
                        <BorderedCard className="w-100 ms-3 d-flex flex-row align-items-center p-3">
                            <Ranking size="44" className="me-3" color="#A7080A"/>
                            <div className="d-flex align-items-start flex-column">
                                <h2>{totalScoredEvents}</h2>
                                <h6 className={styles.card_subtext}>Scored Events</h6>
                            </div>
                        </BorderedCard>
                    </div>
                    <div className="d-flex w-100 my-4">
                        <h5>Events to Judge</h5>
                    </div>

                    {/** Events to judge container **/}

                    {(judgeEvents.filter((event)=>event.submitted == false))?.map( (event) => 
                        {
                            let buttonText = '';

                            if(!event.submitted) buttonText = 'Judge';
                            else buttonText = 'View';


                            return (
                                <>
                                    <BorderedCard darken={event.submitted} className={`w-100  d-flex flex-row align-items-center justify-content-between p-3 mb-4`}>
                                        <div className="d-flex flex-row align-items-center">
                                            {event.submitted ? <TickCircle size="20" color="#27C840" className="me-2"></TickCircle>  : ''}
                                            <div className="d-flex flex-column">
                                                <div className="d-flex">
                                                    <h6 className="m-0">{event.event.event_name}</h6>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <CalendarAdd size="16" color="#AAA" className="me-2"/><p className={styles.card_subtext}>{event.event.event_datetime}</p>
                                                </div>
                                            </div> 
                                        </div>
                                        <div >
                                            <EventStatusButton onClick={()=>{navigator('/judge/event/' + event.event.id)}} className="px-4 py-1" submitted={event.submitted}>{buttonText}</EventStatusButton>
                                        </div>
                                    </BorderedCard>
                                </>
                            );
                        }
                    )}

                    <div className="d-flex w-100 my-4">
                        <h5>Events to View</h5>
                    </div>

                    {/** Events to judge container **/}

                    {(judgeEvents.filter((event)=>event.submitted == true))?.map( (event) => 
                        {
                            let buttonText = '';

                            if(!event.submitted) buttonText = 'Judge';
                            else buttonText = 'View';


                            return (
                                <>
                                    <BorderedCard darken={event.submitted} className={`w-100  d-flex flex-row align-items-center justify-content-between p-3 mb-4`}>
                                        <div className="d-flex flex-row align-items-center">
                                            {event.submitted ? <TickCircle size="20" color="#27C840" className="me-2"></TickCircle>  : ''}
                                            <div className="d-flex flex-column">
                                                <div className="d-flex">
                                                    <h6 className="m-0">{event.event.event_name}</h6>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <CalendarAdd size="16" color="#AAA" className="me-2"/><p className={styles.card_subtext}>{event.event.event_datetime}</p>
                                                </div>
                                            </div> 
                                        </div>
                                        <div >
                                            <EventStatusButton onClick={()=>{navigator('/judge/event/' + event.event.id)}} className="px-4 py-1" submitted={event.submitted}>{buttonText}</EventStatusButton>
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