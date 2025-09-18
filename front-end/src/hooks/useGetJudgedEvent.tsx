import { useEffect, useState } from "react"
import { type JudgeEventCriteriaModel, type JudgeEventTeamScore, type JudgeEventModel, type JudgeEventTeamModel, JudgeEventStatus } from "../models/JudgeModels";

export const useGetJudgedEvent = () => {
    const [event, setEvent] = useState<JudgeEventModel>();
    const [teams, setTeams] = useState<JudgeEventTeamModel[]>([]);
    const [criterias, setCriterias] = useState<JudgeEventCriteriaModel[]>([]);
    const [teamScores, setTeamScores] = useState<JudgeEventTeamScore[]>([]);

    const _fetchJudgedEvent = async (event_id : string) => {
        const event : JudgeEventModel = {
            event_id: "eeee123",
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
                criteria_description: "Musicality"
            },
            {
                criteria_id: "c2",
                criteria_name: "Interpretation",
                criteria_percent: 40,
                criteria_description: "Interpretation"
            },
            {
                criteria_id: "c3",
                criteria_name: "Audience Impact",
                criteria_percent: 20,
                criteria_description: "Audience Impact"
            }
        ];

        setEvent(event);
        setTeams(teams);
        setCriterias(criterias)

    };

    return {event, teams, criterias, teamScores, _fetchJudgedEvent};
}