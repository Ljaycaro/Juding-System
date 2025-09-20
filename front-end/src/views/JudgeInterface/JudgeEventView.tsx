import style from './JudgeEventView.module.css'
import collapsible from './EventCriteriaCollapsible.module.css'
import { useParams } from "react-router-dom";
import { BackHeader } from "../../components/BackHeader";
import { useEffect, useState } from "react";
import { useGetJudgedEvent } from '../../hooks/useGetJudgedEvent';
import { RedButton } from '../../components/RedButton';
import { div } from 'framer-motion/client';
import { Card, CardSubText } from '../../components/Card';

export const JudgeEventView = () => {
    const {event_id} = useParams();
    const {event, teams, criterias, teamScores, _setScore} = useGetJudgedEvent(event_id!);
    const [showCriteriaDetails, setShowCriteriaDetails] = useState(false);


    useEffect( () => {
        console.log(teamScores)
    }, [])

    return (
        <>
            <BackHeader/>

            <div className="d-flex flex-column px-5">
                {/** Title **/}
                <div className="d-flex w-100 justify-content-center py-4">
                    <h1 className={`${style.event_title} m-0`}>Vocal Solo</h1>
                </div>

                {/** Team Score table **/}
                <div className="d-flex w-100 justify-content-center">
                    <table className={`${style.score_sheet} w-100`}>
                        <thead>
                            <tr>
                                <th className='pe-5 d-flex align-items-start'><h6 className={`${style.scoring_header} ${style.team_name} me-5`}>Team</h6></th> 
                                
                                {
                                    criterias?.map( (criteria) => {
                                        return (
                                            <>
                                                <th><h6  className={`${style.scoring_header}`}>{criteria.criteria_name}</h6><h6 className='m-0 text-center'>{criteria.criteria_percent}%</h6></th>
                                            </>
                                        )
                                    })
                                }

                                <th className='text-center px-5'><h6 className={`${style.scoring_header}`}>Total</h6><h6 className='m-0 text-center'>%</h6></th> 
                            </tr>
                        </thead>
                        <tbody>
                            
                            {
                                teams?.map((team) => {

                                    let totalPercent = 0;

                                    teamScores?.forEach( (teamScore) => {
                                        if(teamScore.team_id == team.team_id){
                                            totalPercent += teamScore.percent_score;
                                            console.log(teamScore.percent_score)
                                        } ;
                                    })

                                    return (
                                        <>
                                            <tr className={style.team_row}>
                                                <td ><h6 className={`${style.team_name}`}>{team.team_name}</h6></td> 
                                                
                                                {
                                                    //fill this up with JudgeEventTeamScore
                                                    criterias?.map( (criteria) => {
                                                        const teamScore = (teamScores?.find((score) => score.criteria_id == criteria.criteria_id && score.team_id == team.team_id));
                                                        let defValue = (!!teamScore) ?  teamScore.percent_score.toString() : '0';

                                                        return (
                                                            <>
                                                                <td style={{textAlign: 'center'}}><input type="text" name="" id="" className={style.score_input + ' ' + 'text-center'} placeholder={defValue} onChange={(e)=>{_setScore(e.target, team.team_id, criteria.criteria_id)}}/></td>
                                                            </>
                                                        );
                                                    })
                                                }

                                                {/** Total Score per Team**/}
                                                <td className='text-center' style={{color: '#007537'}}><b>{totalPercent}%</b></td>

                                            </tr>
                                        </>
                                    );
                                })
                            }
                           
                        </tbody>
                    </table>
                </div>
                {/** View Criteria and Submit btn **/}
                <div className="d-flex justify-content-between align-items-center">
                    <h6 className='m-0 red-text user-select-none' onClick={()=>{setShowCriteriaDetails(!showCriteriaDetails)}}>View Criteria Details</h6>
                    <div>
                        <RedButton className='p-1 px-3' style={{borderRadius: '12px'}}>Submit Scores</RedButton>
                    </div> 
                </div>
                
                <Card className={`m-3  ${collapsible.collapsible_card} ${showCriteriaDetails ? '' : collapsible.hide_collapsible_card}`} >
                    <div className='w-100 grid-col2'>
                        <div className='m-4 px-4'>
                            <div>
                                <h6 className=''>Musicality</h6>
                            </div>
                            <div>
                                <CardSubText>
                                    Consider: tone quality, intonation, attacks and releases, resonance, control of ranges, clarity, projection, proper diction, correct rhythm, consistency, warmth, and breath control
                                </CardSubText>
                            </div>
                        </div>

                        <div className='m-4 px-4'>
                            <div>
                                <h6 className=''>Musicality</h6>
                            </div>
                            <div>
                                <CardSubText>
                                    Consider: tone quality, intonation, attacks and releases, resonance, control of ranges, clarity, projection, proper diction, correct rhythm, consistency, warmth, and breath control
                                </CardSubText>
                            </div>
                        </div>

                        <div className='m-4 px-4'>
                            <div>
                                <h6 className=''>Musicality</h6>
                            </div>
                            <div>
                                <CardSubText>
                                    Consider: tone quality, intonation, attacks and releases, resonance, control of ranges, clarity, projection, proper diction, correct rhythm, consistency, warmth, and breath control
                                </CardSubText>
                            </div>
                        </div>

                        <div className='m-4 px-4'>
                            <div>
                                <h6 className=''>Musicality</h6>
                            </div>
                            <div>
                                <CardSubText>
                                    Consider: tone quality, intonation, attacks and releases, resonance, control of ranges, clarity, projection, proper diction, correct rhythm, consistency, warmth, and breath control
                                </CardSubText>
                            </div>
                        </div>
                    </div>
                </Card>
                     
            </div>
            
        </> 
    );
}