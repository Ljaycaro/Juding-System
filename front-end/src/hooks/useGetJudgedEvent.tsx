import { useEffect, useState } from "react"
import { type JudgeEventCriteriaModel, type JudgeEventTeamScore, type JudgeEventModel, type JudgeEventTeamModel, JudgeEventStatus } from "../models/JudgeModels";

export const useGetJudgedEvent = (event_id : string) => {
    const [event, setEvent] = useState<JudgeEventModel>();
    const [teams, setTeams] = useState<JudgeEventTeamModel[]>([]);
    const [criterias, setCriterias] = useState<JudgeEventCriteriaModel[]>([]);
    const [teamScores, setTeamScores] = useState<JudgeEventTeamScore[]>([]);

    const _fetchJudgedEvent = async (event_id : string) => {
        const event : JudgeEventModel = {
            event_id: event_id,
            event_title: "Vocal Solo",
            event_date: "September 21, 2025",
            event_status: JudgeEventStatus.ONGOING
        }

        const teams : JudgeEventTeamModel[] = [
            {
                team_id: "team1",
                team_name: "CEAT"
            },
            {
                team_id: "team2",
                team_name: "BC"
            },
            {
                team_id: "team3",
                team_name: "CHS"
            },
            {
                team_id: "team4",
                team_name: "CEAS"
            }
        ];

        const criterias : JudgeEventCriteriaModel[] = [
            {
                criteria_id: "c1",
                criteria_name: "Musicality",
                criteria_percent: 40,
                criteria_description: `Consider: tone quality, intonation, attacks and releases, resonance, control of ranges, clarity, projection,
                                        proper diction, correct rhythm, consistency, warmth, and breath control`
            },
            {
                criteria_id: "c2",
                criteria_name: "Interpretation",
                criteria_percent: 30,
                criteria_description: `Consider: mood, intensity, style, tempo, phrasing, climax, dynamics, word emphasis, emotional involvement,
                                        and mastery`
            },
            {
                criteria_id: "c3",
                criteria_name: "Audience Impact",
                criteria_percent: 20,
                criteria_description: `Audience Impact Consider: crowd applause – Did the audience like and enjoy the performance?`
            },
            {
                criteria_id: "c4",
                criteria_name: "Stage Deportment",
                criteria_percent: 10,
                criteria_description: `Consider: approach, posture and poise, eye contact, clothing, facial expression, confidence`
            }
        ];

        let scores : JudgeEventTeamScore[] = [];

        //check if theres a score from sessionStorage on this event
        if(!!sessionStorage.getItem(event_id)){
            scores = JSON.parse(sessionStorage.getItem(event_id)!);
        }else{
            for(let i = 0; i < teams.length; i++){
                for(let j = 0; j < criterias.length; j++){
                    scores.push({
                        team_id: teams[i].team_id,
                        event_id: event_id,
                        criteria_id: criterias[j].criteria_id,
                        percent_score: 0
                    } as JudgeEventTeamScore);
                }
            }

            //save to sessionStorage
            sessionStorage.setItem(event_id, JSON.stringify(scores));
        }

        console.log(scores)

        setEvent(event);
        setTeams(teams);
        setCriterias(criterias)
        setTeamScores(scores);

    };

    useEffect(() => {
        if(!!event_id) _fetchJudgedEvent(event_id);
    }, []);



    //responsible for updating scores in useState and in the server
    const _setScore = (htmlInput : HTMLInputElement, teamID : string, criteriaId : string) => {

        let score = parseFloat(htmlInput.value);

        //if score is NaN, then set it to 0
        if(!score) {
            score = 0;        
        }
        const targetCriteria = criterias.find((criteria) => criteria.criteria_id==criteriaId);

        //if the criteria is invalid, ignore...
        if(!targetCriteria) return;

        //if score > criteria_percent, then set it to that percentage, then reflect it to the HtmlInputElement
        if(score > targetCriteria.criteria_percent) {
            score = targetCriteria.criteria_percent;
            htmlInput.value = score.toString();
        }

        const teamScore = {
            team_id: teamID,
            event_id: event!.event_id,
            criteria_id: criteriaId,
            percent_score: score
        } as JudgeEventTeamScore;
        
        console.info(`Changed Score [TeamID:${teamID}] [CriteriaID:${criteriaId}] => ${score}`)

        const otherScores = teamScores.filter((item)=> !(item.team_id == teamID && item.criteria_id == criteriaId));
        console.log(otherScores)
        const newScores = [...otherScores, teamScore];
        
        //save to sessionStorage
        sessionStorage.setItem(event_id, JSON.stringify(newScores));
        setTeamScores(newScores);
    }

    return {event, teams, criterias, teamScores, _fetchJudgedEvent, _setScore};
}