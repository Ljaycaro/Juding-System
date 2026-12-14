import axios from "axios"
import { Api } from "./api"

export const AdminServiceProvider =  {
    countJudges : async () : Promise<{count :number} | null> => { 
        try{
            const response = await axios.get(Api.getUriFor('/api/judges/count'), {headers : Api.authedHeader()});
            return response.data;
        }catch(e : any){
            return {count : 0}
        }
    },
    countEvents : async () : Promise<{count :number} | null>=> {
        try{
            const response = await axios.get(Api.getUriFor('/api/events/count'), {headers : Api.authedHeader()});
            return response.data;
        }catch(e : any){
            return {count : 0}
        }
    },
    countTeams : async () : Promise<{count :number} | null> => {
        try{
            const response = await axios.get(Api.getUriFor('/api/teams/count'), {headers : Api.authedHeader()});
            return response.data;
        }catch(e : any){
            return {count : 0}
        }
    },
    countViolations : async () : Promise<{count :number} | null> => {
        try{
            const response = await axios.get(Api.getUriFor('/api/violations/count'), {headers : Api.authedHeader()});
            return response.data;
        }catch(e : any){
            return {count : 0}
        }
    },

    addTeam : async (name : string) => {
        const response = await axios.post(Api.getUriFor('/api/teams/create'), {name : name}, {headers : Api.authedHeader()});
        return response;
    }
}