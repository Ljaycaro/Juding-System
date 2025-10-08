// Judge Models matching ERD schema

export type JudgeModel = {
    id: number;
    name: string;
    judge_code: string; // auto-generated OTP
    event_ids: string[]; // foreign keys from JudgeEventModel
};

export type JudgeInfo = {
    id: number;
    name: string;
    eventIds: string[];
    judgeCode?: string;
};

// Events
export type JudgeEventModel = {
    event_id: string;
    event_title: string;
    event_date: string;
    event_status: JudgeEventStatus;
};

export enum JudgeEventStatus {
    UPCOMING = "upcoming",
    ONGOING = "ongoing",
    DONE = "done",
}

// Teams
export type JudgeEventTeamModel = {
    team_id: string;
    team_name: string;
};

// Scoring
export type JudgeEventTeamScore = {
    team_id: string;
    event_id: string;
    criteria_id: string;
    percent_score: number;
};

// Criteria
export type JudgeEventCriteriaModel = {
    criteria_id: string;
    criteria_name: string;
    criteria_percent: number;
    criteria_description: string;
};
