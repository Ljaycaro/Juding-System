import axios from "axios";
import { Api } from "./api";

export interface ViolationModel {
  id: number;
  violationName: string;
  description: string;
  deduction: number;
  category?: string;
  event_id?: number | null;
  eventName?: string;
  created_at?: string;
  updated_at?: string;
}

export interface TeamViolationPayload {
  event_id: number;
  team_id: number;
  violations: string[];
}

export const ViolationServiceProvider = {
  async getViolations(): Promise<ViolationModel[]> {
    try {
      const res = await axios.get(Api.getUriFor("/api/violations"), {
        headers: Api.authedHeader(),
      });

      const data: any[] = Array.isArray(res.data)
        ? res.data
        : res.data?.data ?? [];

      return data.map((v) => ({
        id: v.id,
        violationName: v.violationName ?? v.name,
        description: v.description ?? "",
        deduction: Number(v.deduction ?? 0),
        category: v.category ?? "",
        event_id: v.event_id ?? null,
        eventName: v.eventName ?? v.event?.event_name ?? "",
        created_at: v.created_at,
        updated_at: v.updated_at,
      }));
    } catch (error) {
      console.error("Error fetching violations:", error);
      throw error;
    }
  },

  async createViolation(
    violation: Omit<ViolationModel, "id">
  ): Promise<ViolationModel> {
    try {
      const payload = {
        ...violation,
        event_id: violation.event_id ?? null,
      };

      const res = await axios.post(Api.getUriFor("/api/violations"), payload, {
        headers: Api.authedHeader(),
      });

      const v = res.data;
      return {
        id: v.id,
        violationName: v.violationName ?? v.name,
        description: v.description ?? "",
        deduction: Number(v.deduction ?? 0),
        category: v.category ?? "",
        event_id: v.event_id ?? null,
        eventName: v.eventName ?? v.event?.event_name ?? "",
        created_at: v.created_at,
        updated_at: v.updated_at,
      };
    } catch (error) {
      console.error("Error creating violation:", error);
      throw error;
    }
  },

  async updateViolation(
    id: number,
    violation: Omit<ViolationModel, "id">
  ): Promise<ViolationModel> {
    try {
      const payload = {
        ...violation,
        event_id: violation.event_id ?? null,
      };

      const res = await axios.put(Api.getUriFor(`/api/violations/${id}`), payload, {
        headers: Api.authedHeader(),
      });

      const v = res.data;
      return {
        id: v.id,
        violationName: v.violationName ?? v.name,
        description: v.description ?? "",
        deduction: Number(v.deduction ?? 0),
        category: v.category ?? "",
        event_id: v.event_id ?? null,
        eventName: v.eventName ?? v.event?.event_name ?? "",
        created_at: v.created_at,
        updated_at: v.updated_at,
      };
    } catch (error) {
      console.error(`Error updating violation ID ${id}:`, error);
      throw error;
    }
  },

  async deleteViolation(id: number): Promise<void> {
    try {
      await axios.delete(Api.getUriFor(`/api/violations/${id}`), {
        headers: Api.authedHeader(),
      });
    } catch (error) {
      console.error(`Error deleting violation ID ${id}:`, error);
      throw error;
    }
  },

  async getTeamViolations(eventId: number): Promise<{ team_id: number; violations: string[] }[]> {
    try {
      const res = await axios.get(Api.getUriFor(`/api/events/${eventId}/team-violations`), {
        headers: Api.authedHeader(),
      });
      return res.data; 
    } catch (error) {
      console.error("Error fetching team violations:", error);
      throw error;
    }
  },

  async saveTeamViolations(payload: TeamViolationPayload) {
    try {
      const res = await axios.post(Api.getUriFor(`/api/events/${payload.event_id}/team-violations`), payload, {
        headers: Api.authedHeader(),
      });
      return res.data;
    } catch (error) {
      console.error("Error saving team violations:", error);
      throw error;
    }
  },

  async saveFinalResults(eventId: number, finalData: {
    team_id: number;
    final_total: number;
    final_rank: number;
    violations: string[];
  }[]) {
    try {
      const res = await axios.post(
        Api.getUriFor(`/api/events/${eventId}/final-results`),
        { results: finalData },
        { headers: Api.authedHeader() }
      );
      return res.data;
    } catch (error) {
      console.error("Error saving final results:", error);
      throw error;
    }
  }
};
