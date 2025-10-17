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
  sum_of_ranks : number
}

export const useRankTeam = () => {

    const _rankTeams = (judge_id : number, teams : JudgeEventTeamScores[]) => {

        let teamRanks : JudgeTeamRank[] = [];

        //calculate totalScores
        teams?.forEach( (team) => {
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

    const _overallTeamRank = (judgesTeamRank : JudgeTeamRank[], isAcademicEvent : boolean) => {

        interface TeamScore{
            [key:number] : {
                score : number,
                sum_of_ranks : number
            }
        }

        let teamScore : TeamScore = {};

        //calculate totalScores
        judgesTeamRank?.forEach( (rank) => {
            const teamId = parseFloat(rank.judgedEventTeamScore.team_id);
            
            if(teamScore[teamId] == undefined) {
                teamScore[teamId] = {
                    score : rank.totalScore,
                    sum_of_ranks : rank.rank
                };
            }
            else {
                teamScore[rank.judgedEventTeamScore.team_id].score += rank.totalScore
                teamScore[teamId].sum_of_ranks += rank.rank;
            }
        });

        const teamIds = Object.keys(teamScore);
        let overallTeamRanks : OverallTeamRank[] = [];

        teamIds.forEach( (id) => {
            let overallTeamRank : OverallTeamRank = {
                team_id : parseFloat(id),
                total_score_all_judge : teamScore[parseFloat(id)].score,
                team_rank : 0,
                sum_of_ranks : teamScore[parseFloat(id)].sum_of_ranks
            }

            overallTeamRanks.push(overallTeamRank);
        })

        //if academic event
        //sort team ranks by totalScore
        if(isAcademicEvent) {
            overallTeamRanks.sort( (a , b) => (b.sum_of_ranks - a.sum_of_ranks)).reverse();
            //give rank
            let currentRank = 1;
            console.log('------start------')
            for(let i = 0; i < overallTeamRanks.length; i++){
                console.log(`${overallTeamRanks[i].sum_of_ranks} ${overallTeamRanks[i].total_score_all_judge}`)
                if(i == 0){
                    overallTeamRanks[i].team_rank = currentRank;
                    continue;
                }
                    
                if(overallTeamRanks[i].sum_of_ranks > overallTeamRanks[i-1].sum_of_ranks) currentRank++;

                overallTeamRanks[i].team_rank = currentRank;
            }
            console.log('------end------')
        }

        //if socio-cultural event
        else {
            overallTeamRanks.sort( (a , b) => (b.total_score_all_judge - a.total_score_all_judge));
            //give rank
            let currentRank = 1;
            console.log('------start------')
            for(let i = 0; i < overallTeamRanks.length; i++){
                
                if(i == 0){
                    overallTeamRanks[i].team_rank = currentRank;
                    continue;
                }
                    
                if(overallTeamRanks[i].total_score_all_judge < overallTeamRanks[i-1].total_score_all_judge) currentRank++;

                overallTeamRanks[i].team_rank = currentRank;
            }
            console.log('------end------')
        }

        

        return overallTeamRanks;
    }

    return {_rankTeams, _overallTeamRank};

}