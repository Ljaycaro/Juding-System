import axios from "axios";
import { Api } from "./api";

export interface ViolationModel {
  id: number;
  violationName: string; 
  description: string;
  deduction: number;
  category?: string;
  event_id?: number;
  eventName?: string; 
  created_at?: string;
  updated_at?: string;
}

export const ViolationServiceProvider = {
  async getViolations(): Promise<ViolationModel[]> {
    const res = await axios.get(Api.getUriFor("/api/violations"), {
      headers: Api.authedHeader(),
    });

    const data: any[] = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
    return data.map((v) => ({
      id: v.id,
      violationName: v.violationName ?? v.name,
      description: v.description,
      deduction: v.deduction,
      category: v.category,
      event_id: v.event_id,
      eventName: v.eventName ?? "",
      created_at: v.created_at,
      updated_at: v.updated_at,
    }));
  },

  async createViolation(violation: Omit<ViolationModel, "id">): Promise<ViolationModel> {
    const res = await axios.post(Api.getUriFor("/api/violations"), violation, {
      headers: Api.authedHeader(),
    });

    const v = res.data;
    return {
      id: v.id,
      violationName: v.violationName ?? v.name,
      description: v.description,
      deduction: v.deduction,
      category: v.category,
      event_id: v.event_id,
      eventName: v.eventName ?? "",
      created_at: v.created_at,
      updated_at: v.updated_at,
    };
  },

  async updateViolation(id: number, violation: Omit<ViolationModel, "id">): Promise<ViolationModel> {
    const res = await axios.put(Api.getUriFor(`/api/violations/${id}`), violation, {
      headers: Api.authedHeader(),
    });

    const v = res.data;
    return {
      id: v.id,
      violationName: v.violationName ?? v.name,
      description: v.description,
      deduction: v.deduction,
      category: v.category,
      event_id: v.event_id,
      eventName: v.eventName ?? "",
      created_at: v.created_at,
      updated_at: v.updated_at,
    };
  },

  async deleteViolation(id: number): Promise<void> {
    await axios.delete(Api.getUriFor(`/api/violations/${id}`), {
      headers: Api.authedHeader(),
    });
  },
};
