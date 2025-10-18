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

export interface AppliedViolation{
  team_id? : number,
  event_id? : number,
  violation_id? : number
}