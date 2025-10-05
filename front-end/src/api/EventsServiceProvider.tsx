import axios from "axios"
import { Api } from "./api"

export const EventsServiceProvider = {
    getEvents : async() => {
        const events = await axios.get(Api.getUriFor('/api/events'), {headers : Api.authedHeader()});

        console.log(events);
        
        return events;
    }
}