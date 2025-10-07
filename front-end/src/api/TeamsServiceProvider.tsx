import axios from "axios"
import { Api } from "./api"
import type { ITeamModel } from "../models/TeamModels";

export const TeamsServiceProvider = {
    getAllEvents : async () => {
        const teams = await axios.get(Api.getUriFor('/api/teams'), {headers : Api.authedHeader()});

        return teams.data as ITeamModel[];
    }
}