//The Models contained here must follow ERD Schema Definition
//Attributes defined are currently for testing

import type { IEventModel } from "./EventModels"

export interface JudgeModel{
    id : number
    name : string,
    event_ids : string[]
    judge_code : string
}

export type JudgeEventModel = {
    judge_id : string
    event : IEventModel
    submitted : boolean
    score : {} | null
}

export type JudgeEventTeamModel = {
    team_id : string
    team_name: string
}

export type JudgeEventTeamScore = {
    team_id : string
    event_id : string,
    criteria_id : string,
    percent_score : number
}

export type JudgeEventCriteriaModel = {
    criteria_id : string
    criteria_name : string,
    criteria_percent : number;
    criteria_description : string;
}

export const JudgeEventStatus = {
    UPCOMING : 'upcoming',
    ONGOING : 'ongoing',
    DONE : 'done'
}