export interface IEventCriteriaModel {
    id? : string
    event_id?: number
    name: string
    percentage: number
    description: string
}

export interface IEventModel {
    id? : number
    event_name : string
    event_type : string
    event_level : string
    criteria : IEventCriteriaModel[]
    event_datetime : string
}

export const MinorEventScore = {
    1 : 500,
    2 : 425,
    3 : 350,
    4 : 275,
    5 : 200
}

export const MajorEventScore = {
    1 : 1000,
    2 : 875,
    3 : 750,
    4 : 625,
    5 : 500
}