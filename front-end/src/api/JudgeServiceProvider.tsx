import axios from "axios";
import { Api } from "./api";
import type { JudgeModel } from "../models/JudgeModels";

export const JudgeServiceProvider = {
  async getJudges(): Promise<JudgeModel[]> {
    const res = await axios.get(Api.getUriFor("/api/judges"), {
      headers: Api.authedHeader(),
    });
    return res.data;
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
};
