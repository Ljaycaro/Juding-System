import { useEffect, useState } from "react"
import { type JudgeEventCriteriaModel, type JudgeEventTeamScores, type JudgeEventModel, type JudgeEventTeamModel, JudgeEventStatus, type JudgeEventCriteriaScore } from "../models/JudgeModels";
import { JudgeServiceProvider } from "../api/JudgeServiceProvider";
import type { ITeamModel } from "../models/TeamModels";
import { TeamsServiceProvider } from "../api/TeamsServiceProvider";
import type { IEventCriteriaModel } from "../models/EventModels";
import { EventsServiceProvider } from "../api/EventsServiceProvider";

export const useGetJudgedEvent = (event_id : string) => {
    const [event, setEvent] = useState<JudgeEventModel>();
    const [teams, setTeams] = useState<ITeamModel[]>([]);
    const [criterias, setCriterias] = useState<IEventCriteriaModel[]>([]);
    const [teamScores, setTeamScores] = useState<JudgeEventTeamScores[]>([]);
    const [loaded, setLoaded] = useState(false);

    const _fetchJudgedEvent = async (event_id : string) => {

        try{
            const event : JudgeEventModel = ((await JudgeServiceProvider.getEventsOfJudge()).find((e) => e.event.id!.toString() == event_id))!

            const teams : ITeamModel[] = await TeamsServiceProvider.getAllTeams();

            const criterias : IEventCriteriaModel[] = await EventsServiceProvider.getEventCriterias(event.event.id!.toString());

            let scores : JudgeEventTeamScores[] = [];

            //check if theres a score from sessionStorage on this event
            if(!!sessionStorage.getItem(`${JudgeServiceProvider.getJudgeInfo().id}-${event_id}`)){
                scores = JSON.parse(sessionStorage.getItem(`${JudgeServiceProvider.getJudgeInfo().id}-${event_id}`)!);
            }else{
                for(let i = 0; i < teams.length; i++){

                    let criteria_scores : JudgeEventCriteriaScore[] = [];

                    for(let j = 0; j < criterias.length; j++){
                        criteria_scores.push({
                            criteria_id : criterias[j].id!.toString(),
                            score : 0
                        });
                    }

                    scores.push({
                        team_id : teams[i].id!.toString(),
                        criterias : criteria_scores
                    } as JudgeEventTeamScores);
                }

                //save to sessionStorage
                sessionStorage.setItem(`${JudgeServiceProvider.getJudgeInfo().id}-${event_id}`, JSON.stringify(scores));
            }

            if(event.submitted){
                console.log(typeof event.team_scores)
                scores = (typeof event.team_scores == 'string') ? JSON.parse(event.team_scores) : event.team_scores;
                if(!!sessionStorage.getItem(`${JudgeServiceProvider.getJudgeInfo().id}-${event_id}`)) sessionStorage.removeItem(`${JudgeServiceProvider.getJudgeInfo().id}-${event_id}`)
            }

            console.info(event.team_scores)
            console.info(teams)
            console.info(criterias)
            console.info(scores)

            setEvent(event);
            setTeams(teams);
            setCriterias(criterias)
            setTeamScores(scores);

            setLoaded(true);
        } catch ( e : any){
            console.error(e.message);
        }
        

    };

    useEffect(() => {
        if(!!event_id) _fetchJudgedEvent(event_id);
    }, []);



    //responsible for updating scores in useState and in the server
    const _setScore = (htmlInput : HTMLInputElement, teamID : string, criteriaId : string) => {

        let score = parseFloat(htmlInput.value);

        score = Math.round(score);

        //if score is NaN, then set it to 0
        if(!score) {
            score = 0;        
        }

        //if score < 0; set to 0
        if(score < 0) {
            score = 0;
            
        }

        const targetCriteria = criterias.find((criteria) => criteria.id==criteriaId);

        //if the criteria is invalid, ignore...
        if(!targetCriteria) return;

        //if score > criteria_percent, then set it to that percentage, then reflect it to the HtmlInputElement
        if(score > targetCriteria.percentage) {
            score = targetCriteria.percentage;
            
        }

        if(score == 0){
            htmlInput.value = '';
        }
        else htmlInput.value = score.toString();

        const currentScoreOfTeam = teamScores.find((teamScore) => teamScore.team_id == teamID)!;
        const criteriaScore = currentScoreOfTeam!.criterias.find((criteria) => criteria.criteria_id == criteriaId)!
        criteriaScore!.score = score;
        
        
        console.info(`Changed Score [TeamID:${teamID}] [CriteriaID:${criteriaId}] => ${score}`)

        // const otherScores = teamScores.filter((item)=> !(item.team_id == teamID && item. == criteriaId));
        // console.log(otherScores)
        // const newScores = [...otherScores, teamScore];

        const otherTeams = teamScores.filter((teamScore) => teamScore.team_id != teamID);
        
        const newScoresOfTeams = [...otherTeams, currentScoreOfTeam];
        //save to sessionStorage
        sessionStorage.setItem(`${JudgeServiceProvider.getJudgeInfo().id}-${event_id}`, JSON.stringify(newScoresOfTeams));
        setTeamScores(newScoresOfTeams);
    }

    return {event, teams, criterias, teamScores, _fetchJudgedEvent, _setScore, loaded};
}