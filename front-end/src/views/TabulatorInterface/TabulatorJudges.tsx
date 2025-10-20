import { useState } from "react";

type Props = {
  eventId: string;
};

type Criteria = {
  name: string;
  percentage: number;
};

type JudgeScore = {
  team: string;
  values: number[];
  total: number;
  rank: number;
};

type JudgeData = {
  judge: string;
  scores: JudgeScore[];
};

export const TabulatorJudges = ({ eventId }: Props) => {
  const [criteria] = useState<Criteria[]>([
    { name: "Musicality", percentage: 40 },
    { name: "Interpretation", percentage: 30 },
    { name: "Stage Deportment", percentage: 20 },
    { name: "Audience Impact", percentage: 10 },
  ]);

  const [judgesData] = useState<JudgeData[]>([
    {
      judge: "Ethan Gamotoy",
      scores: [
        { team: "CEAT", values: [40, 30, 20, 10], total: 100, rank: 1 },
        { team: "CHS", values: [40, 30, 10, 10], total: 90, rank: 2 },
        { team: "CEAS", values: [40, 20, 10, 10], total: 80, rank: 3 },
        { team: "BC", values: [30, 20, 10, 10], total: 70, rank: 4 },
      ],
    },
    {
      judge: "Derick Ramsay",
      scores: [
        { team: "CEAT", values: [40, 30, 20, 10], total: 100, rank: 1 },
        { team: "CHS", values: [40, 30, 10, 10], total: 90, rank: 2 },
        { team: "CEAS", values: [40, 20, 10, 10], total: 80, rank: 3 },
        { team: "BC", values: [30, 20, 10, 10], total: 70, rank: 4 },
      ],
    },
  ]);

  return (
    <div>
      {judgesData.map((judge, idx) => (
        <div
          key={idx}
          className="mb-4 p-4 rounded bg-white"
          style={{
            border: "none",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          {/* Judge Header */}
          <div
            style={{
              backgroundColor: "#FDEAEA",
              display: "inline-block",
              padding: "6px 14px",
              borderRadius: "6px",
              fontWeight: "600",
              color: "#A7080A",
              marginBottom: "16px",
            }}
          >
            Judge: {judge.judge}
          </div>

          {/* Table */}
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr style={{ borderBottom: "1px solid #ddd" }}>
                <th
                  style={{
                    border: "none",
                    textAlign: "left",
                    padding: "10px 16px",
                    fontWeight: "600",
                  }}
                >
                  Team
                </th>
                {criteria.map((c, i) => (
                  <th
                    key={i}
                    style={{
                      border: "none",
                      textAlign: "center",
                      padding: "10px 16px",
                      fontWeight: "600",
                    }}
                  >
                    {c.name} ({c.percentage}%)
                  </th>
                ))}
                <th
                  style={{
                    border: "none",
                    textAlign: "center",
                    padding: "10px 16px",
                    fontWeight: "600",
                  }}
                >
                  Total
                </th>
                <th
                  style={{
                    border: "none",
                    textAlign: "center",
                    padding: "10px 16px",
                    fontWeight: "600",
                  }}
                >
                  Ranking
                </th>
              </tr>
            </thead>
            <tbody>
              {judge.scores.map((score, sIdx) => (
                <tr
                  key={sIdx}
                  style={{
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <td
                    style={{
                      border: "none",
                      padding: "10px 16px",
                      textAlign: "left",
                      fontWeight: "500",
                    }}
                  >
                    {score.team}
                  </td>
                  {score.values.map((val, vIdx) => (
                    <td
                      key={vIdx}
                      style={{
                        border: "none",
                        padding: "10px 16px",
                        textAlign: "center",
                      }}
                    >
                      {val}
                    </td>
                  ))}
                  <td
                    style={{
                      border: "none",
                      padding: "10px 16px",
                      textAlign: "center",
                    }}
                  >
                    {score.total}
                  </td>
                  <td
                    style={{
                      border: "none",
                      padding: "10px 16px",
                      textAlign: "center",
                      fontWeight: "600",
                    }}
                  >
                    {score.rank}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};
