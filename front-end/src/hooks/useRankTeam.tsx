import { useState } from "react"
import type { JudgeEventTeamScores, JudgeModel } from "../models/JudgeModels"
import type { AppliedViolation } from "../models/ViolationModels"
import type { TeamViolationDeduction } from "./useViolationFunctions"
import { MajorEventScore, MinorEventScore, type IEventModel } from "../models/EventModels"

export interface JudgeTeamRank {
    judge_id : number,
    judgedEventTeamScore : JudgeEventTeamScores
    totalScore : number
    rank : number
}


export interface OverallTeamRank{
  team_id : number
  total_score_all_judge : number
  team_rank : number
  sum_of_ranks : number
  total_points? : number
}

export interface ConsolidatedRow {
    team_id : number,
    sum_of_ranks_judge : number,
    initial_rank : number,
    initial_total_points : number,
    final_total_points : number, //violations is deducted from Major[initial_rank] / Minor[initial_rank]
    final_rank : number,
    judge_count : number;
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

            for(let i = 0; i < overallTeamRanks.length; i++){
                
                if(i == 0){
                    overallTeamRanks[i].team_rank = currentRank;
                    continue;
                }
                    
                if(overallTeamRanks[i].sum_of_ranks > overallTeamRanks[i-1].sum_of_ranks) currentRank++;

                overallTeamRanks[i].team_rank = currentRank;
            }
            
        }

        //if socio-cultural event
        else {
            overallTeamRanks.sort( (a , b) => (b.total_score_all_judge - a.total_score_all_judge));
            //give rank
            let currentRank = 1;

            for(let i = 0; i < overallTeamRanks.length; i++){
                
                if(i == 0){
                    overallTeamRanks[i].team_rank = currentRank;
                    continue;
                }
                    
                if(overallTeamRanks[i].total_score_all_judge < overallTeamRanks[i-1].total_score_all_judge) currentRank++;

                overallTeamRanks[i].team_rank = currentRank;
            }

        }

        

        return overallTeamRanks;
    }

    const _finalPointAndRankAcademics = (event : IEventModel, initialRanks : OverallTeamRank[], appliedViolations : TeamViolationDeduction) => {
        //apply violation deductions if isFinal == true

        let finalRanks : OverallTeamRank[] = [];
        const teamIds = Object.keys(appliedViolations); //convert teamIds to number

        //deduct points from teams
        initialRanks.forEach( (ranks) => {
             const finalTeamRank : OverallTeamRank = {
                team_id: ranks.team_id,
                total_score_all_judge: 0,
                team_rank: ranks.team_rank,
                sum_of_ranks: 0,
                total_points : ((event.event_level == 'Major') ? MajorEventScore[ranks.team_rank] : MinorEventScore[ranks.team_rank] ?? 0)
            }
            const id = teamIds.find(id => id == ranks.team_id.toString());
            
            if(!!id) {
                console.warn(finalTeamRank.total_points);
                finalTeamRank.total_points -= appliedViolations[id].totalDeduction
                
            }
            
            finalRanks.push(finalTeamRank);

        }) //redo, but recompute in backend
        


        //sort by total_points
        finalRanks.sort( (a, b) => b.total_points = a.total_points);

        //finalRanks.forEach( e => console.warn(e.total_points))

        //give rank
        let currentRank = 1;
        for(let i = 0; i < finalRanks.length; i++){
            if(i == 0){
                finalRanks[i].team_rank = currentRank;
                continue;
            }

            if(finalRanks[i].total_points < finalRanks[i-1].total_points) currentRank++;

            finalRanks[i].team_rank = currentRank;
        }

        return finalRanks;

    }


    /** Refactored */
    const _calculateAcademicCombined = (event : IEventModel, judges : JudgeModel[], judgesTeamRank : JudgeTeamRank[], appliedViolations : TeamViolationDeduction) => {
        let teams : ConsolidatedRow[] = [];

        //calculate totalScores
        console.error('---start----');
        judgesTeamRank?.forEach( (rank) => {
            //console.error(rank);
            const teamId = parseFloat(rank.judgedEventTeamScore.team_id);

            //is team added to `teams`?
            let targetTeam : ConsolidatedRow = teams.find( (team) => team.team_id == teamId);
            if(!targetTeam){
                targetTeam = {
                    team_id : parseFloat(rank.judgedEventTeamScore.team_id),
                    sum_of_ranks_judge : 0,
                    initial_rank : 0,
                    initial_total_points : 0,
                    final_total_points : 0, //violations is deducted from Major[initial_rank] / Minor[initial_rank]
                    final_rank : 0,
                    judge_count : 0
                }

                teams.push(targetTeam);
            }

            targetTeam.initial_total_points += rank.totalScore;
            targetTeam.sum_of_ranks_judge += rank.rank;
            targetTeam.judge_count++;
            
        });

        console.error('---end----');

        let finalizedTeams : ConsolidatedRow[] = [];

        
        for(let i = 0; i < teams.length; i++){
            console.error(teams[i])

            //average the initial score here
            teams[i].initial_total_points = teams[i].initial_total_points / judges.length;
            if(teams[i].judge_count == judges.length) finalizedTeams.push(teams[i]);
        }

        teams = finalizedTeams;



        //sort reversed, biggest to smallest, in terms of sum_of_ranks_judge
        teams.sort( (a, b) => -(b.sum_of_ranks_judge - a.sum_of_ranks_judge))

        //calculate initial ranks and average the total score
        let currentRank = 1;

        for(let i = 0; i < teams.length; i++){

            
            if(i > 0 && teams[i].sum_of_ranks_judge > teams[i-1].sum_of_ranks_judge) currentRank++;


            teams[i].initial_rank = currentRank;

            const points = (event?.event_level == 'Major') ? MajorEventScore : MinorEventScore;
            teams[i].final_total_points = points[teams[i].initial_rank];

            //has violation
            if(!!appliedViolations[teams[i].team_id]){
                const violations = appliedViolations[teams[i].team_id];

                teams[i].final_total_points -= violations.totalDeduction;
            }
        }

        //sort smallest to biggest, in terms of final_total_points
        teams.sort( (a, b) => (b.final_total_points - a.final_total_points))

        //calculate final ranks
        currentRank = 1;
        for(let i = 0; i < teams.length; i++){
 
            if(i > 0 && teams[i].final_total_points < teams[i-1].final_total_points) currentRank++;

            teams[i].final_rank = currentRank;

        }

        
        return teams;

    }

    const _calculateSocioCombined = (event : IEventModel, judges : JudgeModel[], judgesTeamRank : JudgeTeamRank[]) => {
        let teams : ConsolidatedRow[] = [];

        //calculate totalScores
        console.error('---start----');
        judgesTeamRank?.forEach( (rank) => {
            //console.error(rank);
            const teamId = parseFloat(rank.judgedEventTeamScore.team_id);

            //is team added to `teams`?
            let targetTeam : ConsolidatedRow = teams.find( (team) => team.team_id == teamId);
            if(!targetTeam){
                targetTeam = {
                    team_id : parseFloat(rank.judgedEventTeamScore.team_id),
                    sum_of_ranks_judge : 0,
                    initial_rank : 0,
                    initial_total_points : 0,
                    final_total_points : 0, //violations is deducted from Major[initial_rank] / Minor[initial_rank]
                    final_rank : 0,
                    judge_count : 0
                }

                teams.push(targetTeam);
            }

            targetTeam.initial_total_points += rank.totalScore;
            targetTeam.sum_of_ranks_judge += rank.rank;
            targetTeam.judge_count++;
            
        });

        console.error('---end----');

        let finalizedTeams : ConsolidatedRow[] = [];

        
        for(let i = 0; i < teams.length; i++){
            console.error(teams[i])

            //average it here
            teams[i].initial_total_points = teams[i].initial_total_points / judges.length;
            if(teams[i].judge_count == judges.length) finalizedTeams.push(teams[i]);
        }

        teams = finalizedTeams;



        //sort smallest to biggest, in terms of initial_total_points (average)
        teams.sort( (a, b) => (b.initial_total_points - a.initial_total_points))

        //calculate initial ranks and average the total score
        let currentRank = 1;

        for(let i = 0; i < teams.length; i++){
            
            if(i > 0 && teams[i].initial_total_points < teams[i-1].initial_total_points) currentRank++;


            teams[i].initial_rank = currentRank;

            const points = (event?.event_level == 'Major') ? MajorEventScore : MinorEventScore;
            teams[i].final_total_points = points[teams[i].initial_rank];

            //has violation
            // if(!!appliedViolations[teams[i].team_id]){
            //     const violations = appliedViolations[teams[i].team_id];

            //     teams[i].final_total_points -= violations.totalDeduction;
            // }
        }

        // //sort smallest to biggest, in terms of final_total_points
        // teams.sort( (a, b) => (b.final_total_points - a.final_total_points))

        // //calculate final ranks
        // currentRank = 1;
        // for(let i = 0; i < teams.length; i++){
 
        //     if(i > 0 && teams[i].final_total_points < teams[i-1].final_total_points) currentRank++;

        //     teams[i].final_rank = currentRank;

        // }

        
        return teams;

    }

    
    return {_rankTeams, _overallTeamRank, _calculateAcademicCombined, _calculateSocioCombined};

}