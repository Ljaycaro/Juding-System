import { useState } from "react"
import type { JudgeEventTeamScores } from "../models/JudgeModels"

interface TeamRank {
    judgedEventTeamScore : JudgeEventTeamScores
    totalScore : number
    rank : number
}

export const useRankTeam = () => {

    const _rankTeams = (teams : JudgeEventTeamScores[]) => {

        let teamRanks : TeamRank[] = [];

        //calculate totalScores
        teams.forEach( (team) => {
            let teamRank : TeamRank = {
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

    return {_rankTeams};

}