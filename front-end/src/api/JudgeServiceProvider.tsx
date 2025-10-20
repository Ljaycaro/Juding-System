import axios from "axios";
import { Api } from "./api";
import type { JudgeEventModel, JudgeEventTeamScores, JudgeModel } from "../models/JudgeModels";
import type { IEventModel } from "../models/EventModels";
import { UserServiceProvider } from "./UserServiceProvider";
import type { JudgedEvent } from "../views/AdminPage/JudgeManagementPage/JudgeManagement";
import type { StringValueToken } from "html2canvas/dist/types/css/syntax/tokenizer";

export const JudgeServiceProvider = {
  loginJudge : async (judge_code : string) => {

    const cleanJudgeCode = judge_code.trim();

    const response = await axios.post(Api.getUriFor('/api/judge/login'), {'judge_code' : cleanJudgeCode}, {headers : Api.defaultHeader()});

    const success = response.data.success == true;

    if(success) {
      sessionStorage.setItem("judge_info", JSON.stringify(response.data.judge));
      Api.setToken(response.data.token)
    }

    return success;
  },

  getJudgeInfo : () => {
    if(!!sessionStorage.getItem('judge_info')) return JSON.parse(sessionStorage.getItem('judge_info')!);

    return {
      id : null,
      name : 'null',
      judge_code : 'null'

    };
  },

  getJudges : async () => {
    const res = await axios.get(Api.getUriFor("/api/judges"), {
      headers: Api.authedHeader(),
    });
    return res.data as JudgeModel[];
  },

  async createJudge(judge: Omit<JudgeModel, "id" | "judge_code">): Promise<JudgeModel> {
    const res = await axios.post(Api.getUriFor("/api/judges"), judge, {
      headers: Api.authedHeader(),
    });
    return res.data;
  },

  async updateJudge(id: number, judge: Omit<JudgeModel, "id" | "judge_code">): Promise<JudgeModel> {
    const res = await axios.put(Api.getUriFor(`/api/judges/${id}`), judge, {
      headers: Api.authedHeader(),
    });
    return res.data;
  },

  async deleteJudge(id: number): Promise<void> {
    await axios.delete(Api.getUriFor(`/api/judges/${id}`), {
      headers: Api.authedHeader(),
    });
  },

  async countJudges(): Promise<number> {
    const res = await axios.get(Api.getUriFor("/api/judges/count"), {
      headers: Api.authedHeader(),
    });
    return res.data.count;
  },

  getEvents : async (judge_id : number) => {
    const events = await axios.get(Api.getUriFor(`/api/judges/events/${judge_id}`), {headers : Api.authedHeader()});
    console.info(events);

    const data = events.data as JudgeEventModel[];
    
    return data.map( (d) => ({
      judge_id : d.judge_id,
      event : d.event,
      submitted : d.submitted,
      team_scores : (typeof d.team_scores === 'string' ) ? JSON.parse(d.team_scores) as JudgeEventTeamScores[] : d.team_scores
    }));
  },

  getEventsOfJudge : async () : Promise<JudgeEventModel[]> => {
    return await JudgeServiceProvider.getEvents(JudgeServiceProvider.getJudgeInfo().id) as JudgeEventModel[];
  },

  finalizeEventScore : async (event_id : string, team_scores : JudgeEventTeamScores[]) => {
    console.log(team_scores);
    const response = await axios.post(Api.getUriFor('/api/judges/event/finalize'), {event_id : event_id, judge_id : JudgeServiceProvider.getJudgeInfo().id.toString(), team_scores : team_scores}, {headers : Api.authedHeader()})
    return response.data.success
  },

  getJudgeEventScore : async (judge_id : string, event_id : string) => {
    const response = await axios.post(Api.getUriFor('/api/judges/event/score'), {judge_id : judge_id, event_id : event_id}, {headers : Api.authedHeader()});
    return response.data;
  },

  getJudgeFinalizedEvents : async (judge_id : number) => {
    const response = await axios.get(Api.getUriFor(`/api/judges/${judge_id}/finalized`), {headers : Api.authedHeader()});
    return response.data?.map( (map) => ({
      judge_id : map.judge_id,
      event_id : map.event_id
    } as JudgedEvent));
  },
};
