export interface ViolationModel {
  id?: number;
  violationName: string;
  description?: string;
  deduction: number;
  category?: string;
  event_id?: number | null;
  eventName?: string;
  created_at?: string;
  updated_at?: string;
}
