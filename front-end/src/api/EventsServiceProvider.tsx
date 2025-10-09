import axios from "axios"
import { Api } from "./api"
import type { IEventModel } from "../models/EventModels";

export const EventsServiceProvider = {
    getEvents : async() => {
        const events = await axios.get(Api.getUriFor('/api/events'), {headers : Api.authedHeader()});

        console.log(events);

        return events.data as IEventModel[];
    },

    createNewEvent : async (event : IEventModel) => {
        const status = await axios.post(Api.getUriFor('/api/events/create'), event, {headers : Api.authedHeader()});
        return status;
    },

    editEvent : async (event : IEventModel) => {
        const status = await axios.put(Api.getUriFor(`/api/events/edit/${event.id!}`), event, {headers : Api.authedHeader()});
        return status;
    },

    getEventCriterias : async (event_id : string) => {
        const criterias = await axios.get(Api.getUriFor(`/api/events/${event_id}/criteria`), {headers : Api.authedHeader()})

        return criterias.data;
    }
}