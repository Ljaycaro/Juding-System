import { useEffect, useState } from "react";
import type { IEventModel, IEventCriteriaModel } from "../../models/EventModels";
import type { JudgeEventCriteriaModel, JudgeEventCriteriaScore, JudgeEventModel,  JudgeModel } from "../../models/JudgeModels";
import { useNavigate } from "react-router-dom";
import { JudgeServiceProvider } from "../../api/JudgeServiceProvider";
import type { ITeamModel } from "../../models/TeamModels";
import { h2 } from "framer-motion/client";

type Props = {
  event : IEventModel
  judges : JudgeModel[]
  teams : ITeamModel[]
  eventCriteria : IEventCriteriaModel[]
  judgeEventScores : JudgeEventModel[]
};

export const TabulatorJudges = ({ event, judges, teams, eventCriteria, judgeEventScores }: Props) => {

  const navigator = useNavigate();

  useEffect( () => {

  }, [eventCriteria, judgeEventScores]);

  if(judges != null && judges.length <= 0) return (<h4>No judges assigned...</h4>);

  return (
    <div>
      {judgeEventScores?.map((judgeEventScore, idx) => (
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
            Judge: {judges?.find(judge=>judge?.id == parseFloat(judgeEventScore?.judge_id))?.name}
          </div>

          {/* Table */}
          { (judgeEventScore?.submitted || !!judgeEventScore?.team_scores) ?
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
                {eventCriteria?.map((c, i) => (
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
                
              {teams?.map( team  => 
                 (<TeamRow team_name={team.name} criteria={judgeEventScore.team_scores?.find(ts => parseFloat(ts.team_id) == team.id)?.criterias} criteria_count={eventCriteria.length} ></TeamRow>)
              )}
              


              {/* {judge.map((score, sIdx) => (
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
              ))} */}
            </tbody>
          </table> : <h1>No Response Yet</h1>
          }
        </div>
      ))}
    </div>
  );
};



interface TeamRowProp{
  team_name : string,
  criteria_count : number; //From the IEventCriteria... not the JudgeEventCriteriaScore
  criteria : JudgeEventCriteriaScore[]
}
const TeamRow = ({team_name, criteria, criteria_count} : TeamRowProp) => {

  const [totalScore, setTotalScore] = useState(0);

  useEffect( ()=> {
    let score = 0;
    criteria?.forEach((c) => {score += c.score});

    setTotalScore(score);
  }, []);

  return (
    <>
      <tr style={{ borderBottom: "1px solid #eee" }}>
          <td
            style={{
              border: "none",
              padding: "10px 16px",
              textAlign: "left",
              fontWeight: "500",
            }}
          >
            
            {team_name}
          </td>

          {!criteria ? <td colSpan={criteria_count}>No scores for this team</td>  : ''}

          {criteria?.map(( c ) => {

            return (
              <>
                <td
                  style={{
                    border: "none",
                    padding: "10px 16px",
                    textAlign: "center",
                  }}
                >
                  {c.score}
                </td>
              </>
            )
          })}
          <td
            style={{
              border: "none",
              padding: "10px 16px",
              textAlign: "center",
            }}
          >
            {totalScore}
          </td>
          <td
            style={{
              border: "none",
              padding: "10px 16px",
              textAlign: "center",
              fontWeight: "600",
            }}
          >
            {1}
          </td>
        </tr>                
    </>
  );  
}