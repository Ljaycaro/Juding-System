import style from './JudgeEventView.module.css'
import collapsible from './EventCriteriaCollapsible.module.css'
import { useParams } from "react-router-dom";
import { BackHeader } from "../../components/BackHeader";
import { useEffect, useState } from "react";
import { useGetJudgedEvent } from '../../hooks/useGetJudgedEvent';
import { RedButton } from '../../components/RedButton';
import { div } from 'framer-motion/client';
import { Card, CardSubText } from '../../components/Card';
import { ConfirmPopupModal } from '../../components/PopupModal';
import { Spinner } from 'react-bootstrap';
import { JudgeServiceProvider } from '../../api/JudgeServiceProvider';
import type { JudgeEventTeamScores } from '../../models/JudgeModels';

export const JudgeEventView = () => {
    const {event_id} = useParams();
    const {event, teams, criterias, teamScores, _setScore, loaded} = useGetJudgedEvent(event_id!);
    const [showCriteriaDetails, setShowCriteriaDetails] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const [isEventScoreSubmitted, setEventScoreSubmitted] = useState(false); //this is for testing only, to emulate finalization of scores

    const toggleConfirmModal = () => {
        setShowConfirmModal(!showConfirmModal);
    }


    //api post request to the server
    const _submitFinalScore = () => {
        setShowConfirmModal(false);
        setEventScoreSubmitted(true);
        const teamScores = sessionStorage.getItem(`${JudgeServiceProvider.getJudgeInfo().id}-${event_id}`);
        if(!!teamScores){

            JudgeServiceProvider.finalizeEventScore(event!.event.id!.toString(), JSON.parse(teamScores) as JudgeEventTeamScores[]);
        }
        
    }


    useEffect( () => {
        console.log(teamScores)

        if(!!event){
            //_submitFinalScore();
            setEventScoreSubmitted(event.submitted)
        }
    }, [event])

    if(!loaded) return 
    (
        <div className="d-flex justify-content-center align-items-center" style={{ position: 'absolute', zIndex: '1000', width : '100vw', height : '100vh'}}>
            <Spinner></Spinner>
        </div>
    );

    return (
        <>
            <BackHeader/>

            <div className="d-flex flex-column px-5">
                {/** Title **/}
                <div className="d-flex w-100 justify-content-center py-4">
                    <h1 className={`${style.event_title} m-0`}>{event?.event.event_name}</h1>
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
                                                <th><h6  className={`${style.scoring_header}`}>{criteria.name}</h6><h6 className='m-0 text-center'>{criteria.percentage}%</h6></th>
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

                                    // teamScores?.forEach( (teamScore) => {
                                    //     if(teamScore.team_id == team.id?.toString()){
                                    //         totalPercent += teamScore.percent_score;
                                    //         console.log(teamScore.)
                                    //     } ;
                                    // })
                                    //console.error([{'key' : 'val'}, {'key' : 'val'}]);
                                    //console.error(teamScores)
                                    const judgeEventTeamScore = teamScores.find((teamScore) => teamScore.team_id == team.id!.toString())

                                    judgeEventTeamScore?.criterias.forEach( (teamScores) => {
                                        totalPercent += teamScores.score
                                    });

                                    const criteriaScores = teamScores?.find((teamScore) => teamScore.team_id == team.id!.toString())?.criterias ?? null;

                                    return (
                                        <>
                                            <tr className={style.team_row}>
                                                <td ><h6 className={`${style.team_name}`}>{team.name}</h6></td> 

                                                {(!criteriaScores && isEventScoreSubmitted) ? <td colSpan={criterias.length}>Scores are not available for this team...</td> : ''}
                                                
                                                {
                                                    //filter by team_id
                                                    criteriaScores?.map( (criteria) => {
                                                        const teamScore = criteria.score;
                                                        let defValue = (!!teamScore) ?  teamScore.toString() : '0';

                                                        return (
                                                            <>
                                                                { defValue == '0' ?
                                                                    <td style={{textAlign: 'center'}}><input type="number" name="" id="" className={style.score_input + ' ' + 'text-center number-field hide-input-caret'} placeholder={defValue} onChange={(e)=>{_setScore(e.target, team.id!.toString(), criteria.criteria_id)}} readOnly={isEventScoreSubmitted}/></td> : 
                                                                    <td style={{textAlign: 'center'}}><input type="number" name="" id="" className={style.score_input + ' ' + 'text-center number-field hide-input-caret'} placeholder={'0'} defaultValue={defValue} onChange={(e)=>{_setScore(e.target, team.id!.toString(), criteria.criteria_id)}}  readOnly={isEventScoreSubmitted}/></td> 
                                                                    
                                                                }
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
                <div className="d-flex justify-content-between align-items-center my-3">
                    <h6 className='m-0 red-text user-select-none' onClick={()=>{setShowCriteriaDetails(!showCriteriaDetails)}}>View Criteria Details</h6>
                    <div>
                        {
                            isEventScoreSubmitted ? 
                            
                            <button className={style['submitted-button']} style={{padding: '4px 16px', fontWeight: '600'}}>Submitted</button> : 
                            <RedButton className='p-1 px-3' style={{borderRadius: '12px'}} onClick={()=>{toggleConfirmModal()}}>Submit Scores</RedButton>
                        }
                        
                    </div> 
                </div>
                
                <Card className={`m-3  ${collapsible.collapsible_card} ${showCriteriaDetails ? '' : collapsible.hide_collapsible_card}`} >
                    <div className='w-100 grid-col2'>
                        
                        {
                            criterias.map( (criteria) => {
                                return (
                                    <>
                                        <div className='m-4 px-4'>
                                            <div>
                                                <h6 className=''>{criteria.name}</h6>
                                            </div>
                                            <div>
                                                <CardSubText>
                                                    {criteria.description}
                                                </CardSubText>
                                            </div>
                                        </div>
                                    </>
                                );
                            })
                        }
                        
                    </div>
                </Card>

                {
                    showConfirmModal ? 

                    <ConfirmPopupModal title={'Confirmation'} description={'Are you sure you want to submit your scores? Once submitted, they cannot be changed.'} onConfirm={()=>{_submitFinalScore()}} onCancel={()=>{setShowConfirmModal(false)}}  /> : ''
                }
                     
            </div>
            
        </> 
    );
}