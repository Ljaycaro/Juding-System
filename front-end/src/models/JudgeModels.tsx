export type JudgeEventModel = {
    event_title : string,
    event_date : string,
    event_status : string, //JudgeEventStatus
}

export const JudgeEventStatus = {
    UPCOMING : 'upcoming',
    ONGOING : 'ongoing',
    DONE : 'done'
}