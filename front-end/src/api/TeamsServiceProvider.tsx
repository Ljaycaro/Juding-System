import axios from "axios"
import { Api } from "./api"
import type { ITeamModel } from "../models/TeamModels";

export const TeamsServiceProvider = {
    getAllTeams : async () => {
        const teams = await axios.get(Api.getUriFor('/api/teams'), {headers : Api.authedHeader()});

        return teams.data as ITeamModel[];
    },

    deleteTeam : async (id) => {

        const response = await axios.delete(Api.getUriFor(`/api/teams/${id}`), {headers: Api.authedHeader()});

        return response.data;
    
    },

    editTeamName : async (teamId : number, newTeamName : string) => {
        const res = await axios.put( Api.getUriFor(`/api/teams/${teamId}`), { name: newTeamName }, { headers: Api.authedHeader()} );
        return res.data as ITeamModel;
    }
}