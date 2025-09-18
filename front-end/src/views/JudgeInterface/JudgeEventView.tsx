import style from './JudgeEventView.module.css'
import { useParams } from "react-router-dom";
import { BackHeader } from "../../components/BackHeader";
import { useEffect } from "react";
import { useGetJudgedEvent } from '../../hooks/useGetJudgedEvent';

export const JudgeEventView = () => {
    const {event_id} = useParams();
    const {event, teams, criterias, teamScores, _fetchJudgedEvent} = useGetJudgedEvent();

    useEffect( () => {
        if(!!event_id) _fetchJudgedEvent(event_id);
    }, [])

    return (
        <>
            <BackHeader/>

            <div className="d-flex flex-column">
                {/** Title **/}
                <div className="d-flex w-100 justify-content-center py-4">
                    <h1 className={`${style.event_title} m-0`}>Vocal Solo</h1>
                </div>

                {/** Team Score table **/}
                <div className="d-flex w-100 justify-content-center">
                    <table className={style.score_sheet}>
                        <thead>
                            <tr>
                                <th className='pe-5 d-flex align-items-start'><h6 className={`${style.scoring_header} me-5`}>Team</h6></th> 
                                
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
                                    return (
                                        <>
                                            <tr className={style.team_row}>
                                                <td ><h6 className={`${style.team_name}`}>{team.team_name}</h6></td> 
                                                
                                                {
                                                    //fill this up with JudgeEventTeamScore
                                                    criterias?.map( (criteria) => {
                                                        let defValue = '0%';
                                                        return (
                                                            <>
                                                                <td style={{textAlign: 'center'}}><input type="text" name="" id="" className={style.score_input + ' ' + 'text-center'} defaultValue={defValue}/></td>
                                                            </>
                                                        );
                                                    })
                                                }

                                                {/** Total Score per Team**/}
                                                <td className='text-center' style={{color: '#007537'}}><b>0%</b></td>

                                            </tr>
                                        </>
                                    );
                                })
                            }
                           
                        </tbody>
                    </table>
                </div>
            </div>
            
        </> 
    );
}