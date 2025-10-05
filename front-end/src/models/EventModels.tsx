export interface IEventCriteriaModel {
    id: string
    name: string
    percentage: number
    description: string
}

export interface IEventModel {
    id : string
    eventName : string
    eventType : string
    eventLevel : string
    criteria : IEventCriteriaModel[]
}