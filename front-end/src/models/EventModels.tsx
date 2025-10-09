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