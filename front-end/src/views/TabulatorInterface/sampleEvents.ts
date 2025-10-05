// sampleEvents.ts

export type Criteria = {
  criteria: string;
  percentage: string;
  description: string;
};

export type Judge = {
  name: string;
  scores: {
    team: string;
    values: number[];
    total: number;
    rank: number;
  }[];
};

export type EventDetail = {
  id: number;
  eventName: string;
  category: string;
  eventType: string;
  eventLevel: string;
  criteria: Criteria[];
  judges: Judge[];
};

export const sampleEvents: EventDetail[] = [
  {
    id: 1,
    eventName: "Dramatic Skit",
    category: "Academic Events",
    eventType: "Academic Events",
    eventLevel: "Minor",
    criteria: [
      { criteria: "Content", percentage: "40", description: "" },
      { criteria: "Creativity", percentage: "30", description: "" },
      { criteria: "Delivery", percentage: "30", description: "" },
    ],
    judges: [],
  },
  {
    id: 2,
    eventName: "Campus Patrol",
    category: "Academic Events",
    eventType: "Academic Events",
    eventLevel: "Minor",
    criteria: [],
    judges: [],
  },
  {
    id: 3,
    eventName: "Mass Dance",
    category: "Socio-Cultural Events",
    eventType: "Socio-Cultural Events",
    eventLevel: "Major",
    criteria: [],
    judges: [],
  },
  {
    id: 4,
    eventName: "Vocal Solo",
    category: "Socio-Cultural Events",
    eventType: "Socio-Cultural Events",
    eventLevel: "Major",
    criteria: [
      { criteria: "Musicality", percentage: "40", description: "" },
      { criteria: "Interpretation", percentage: "30", description: "" },
      { criteria: "Stage Deportment", percentage: "20", description: "" },
      { criteria: "Audience Impact", percentage: "10", description: "" },
    ],
    judges: [
      {
        name: "Ethan Gamaytoy",
        scores: [
          { team: "CEAT", values: [40, 30, 20, 10], total: 100, rank: 1 },
          { team: "CHS", values: [40, 30, 10, 10], total: 90, rank: 2 },
          { team: "CEAS", values: [40, 20, 10, 10], total: 80, rank: 3 },
          { team: "BC", values: [30, 20, 10, 10], total: 70, rank: 4 },
        ],
      },
      {
        name: "Derick Ramsay",
        scores: [
          { team: "CEAT", values: [40, 30, 20, 10], total: 100, rank: 1 },
          { team: "CHS", values: [40, 30, 10, 10], total: 90, rank: 2 },
          { team: "CEAS", values: [40, 20, 10, 10], total: 80, rank: 3 },
        ],
      },
    ],
  },
];
