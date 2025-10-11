import { useState } from "react"
import type { JudgeEventTeamScores } from "../models/JudgeModels"

export interface JudgeTeamRank {
    judge_id : number,
    judgedEventTeamScore : JudgeEventTeamScores
    totalScore : number
    rank : number
}

export interface TeamTotalScore {
    team_id : number,
    total_score_per_judge : number[]
}

export interface OverallTeamRank{
  team_id : number
  total_score_all_judge : number
  team_rank : number
}

export const useRankTeam = () => {

    const _rankTeams = (judge_id : number, teams : JudgeEventTeamScores[]) => {

        let teamRanks : JudgeTeamRank[] = [];

        //calculate totalScores
        teams.forEach( (team) => {
            let teamRank : JudgeTeamRank = {
                judge_id : judge_id,
                judgedEventTeamScore : team,
                totalScore : 0,
                rank : 0
            }

            team.criterias.forEach( (criteria) => {
                teamRank.totalScore += criteria.score
            });

            teamRanks.push(teamRank);
        });


        //sort team ranks by totalScore
        teamRanks.sort( (a , b) => (b.totalScore - a.totalScore));

        //give rank
        let currentRank = 1;
        for(let i = 0; i < teamRanks.length; i++){
            if(i == 0){
                teamRanks[i].rank = currentRank;
                continue;
            }

            if(teamRanks[i].totalScore < teamRanks[i-1].totalScore) currentRank++;

            teamRanks[i].rank = currentRank;
        }

        return teamRanks;
    }

    const _overallTeamRank = (teams_total : TeamTotalScore[]) => {
        let teamRanks : OverallTeamRank[] = [];

        //calculate totalScores
        teams_total.forEach( (team) => {
            let teamRank : OverallTeamRank = {
                team_id: team.team_id,
                total_score_all_judge: 0,
                team_rank: 0
            }

            team.total_score_per_judge.forEach( (score) => {
                teamRank.total_score_all_judge += score;
            });

            teamRanks.push(teamRank);
        });


        //sort team ranks by totalScore
        teamRanks.sort( (a , b) => (b.total_score_all_judge - a.total_score_all_judge));

        //give rank
        let currentRank = 1;
        for(let i = 0; i < teamRanks.length; i++){
            if(i == 0){
                teamRanks[i].team_rank = currentRank;
                continue;
            }

            if(teamRanks[i].total_score_all_judge < teamRanks[i-1].total_score_all_judge) currentRank++;

            teamRanks[i].team_rank = currentRank;
        }

        return teamRanks;
    }

    return {_rankTeams, _overallTeamRank};

}