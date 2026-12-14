import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import type {
  IEventModel,
  IEventCriteriaModel,
} from "../../models/EventModels";
import type {
  JudgeEventCriteriaScore,
  JudgeEventModel,
  JudgeModel,
} from "../../models/JudgeModels";
import type { ITeamModel } from "../../models/TeamModels";
import { useNavigate } from "react-router-dom";
import { useRankTeam } from "../../hooks/useRankTeam";

type Props = {
  event: IEventModel;
  judges: JudgeModel[];
  teams: ITeamModel[];
  eventCriteria: IEventCriteriaModel[];
  judgeEventScores: JudgeEventModel[];
};

export const TabulatorJudges = ({
  event,
  judges,
  teams,
  eventCriteria,
  judgeEventScores,
}: Props) => {
  const navigator = useNavigate();
  const { _rankTeams } = useRankTeam();

  useEffect(() => {}, [eventCriteria, judgeEventScores]);

  if (judges != null && judges.length <= 0)
    return <h4>No judges assigned...</h4>;

  // 📄 Export PDF for a single judge (with event header)
  const handleExportPDF = async (judgeName: string) => {
    const element = document.getElementById(
      `judge-${judgeName.replace(/\s+/g, "-")}`
    );
    if (!element) return;

    const exportBtn = document.getElementById(`judge-${judgeName?.replace(/\s+/g, "-")}-export`);
    const judgeNameBar = document.getElementById(`judge-${judgeName?.replace(/\s+/g, "-")}-name`);
    element.style.width = 'fit-content';
    exportBtn.style.opacity = '0';
    judgeNameBar.style.opacity = '0';
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: "letter",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    //draw line

    pdf.setFontSize(12);
    const lineY = pageHeight - 60;
    pdf.line(pageWidth / 2 - 100, lineY, pageWidth / 2 + 100, lineY);
    pdf.text("Judge Signature", pageWidth / 2, lineY + 20, {
      align: "center",
    });

    // Add table image
    let imgWidth = pageWidth; //100% of pageWidth
    let imgHeight = (canvas.height * imgWidth) / canvas.width;
    let tableXPos = (pageWidth - imgWidth) * 0.5;
    let tableYPos = 60;
    let bottomEdgeY = tableYPos + imgHeight;


    if(bottomEdgeY > lineY){
      let diff = (bottomEdgeY - lineY) + 25;

      imgHeight -= diff;
      imgWidth = imgHeight * canvas.width / canvas.height;
      tableXPos = (pageWidth - imgWidth) * 0.5;
    }

    pdf.addImage(imgData, "PNG", tableXPos, tableYPos, imgWidth, imgHeight);

    // 🏷️ Event Header (only visible in PDF)
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.text(event.event_name, pageWidth / 2, 30, { align: "center" });
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    pdf.text(event.event_type || "", pageWidth / 2, 50, { align: "center" });
    pdf.text(`Judge: ${judgeName}`, pageWidth / 2, 60, { align: "center" });

    // Footer
    const currentDate = new Date().toLocaleString();
    pdf.setFontSize(10);
    pdf.text(`Printed on: ${currentDate}`, pageWidth - 180, pageHeight - 20);

    pdf.save(`${judgeName.replace(/\s+/g, "_")}_Report_${event.id}.pdf`);
    element.style.width = '100%';
    exportBtn.style.opacity = '1';
    judgeNameBar.style.opacity = '1';
  };

  return (
    <div>
      {judgeEventScores?.map((judgeEventScore, idx) => {
        const judgeName = judges?.find(
          (j) => j?.id == parseFloat(judgeEventScore?.judge_id)
        )?.name;

        const judgeTeamRank = _rankTeams(
          parseFloat(judgeEventScore.judge_id),
          judgeEventScore.team_scores
        );

        return (
          <div
            key={idx}
            id={`judge-${judgeName?.replace(/\s+/g, "-")}`}
            className="mb-4 p-4 rounded bg-white position-relative"
            style={{
              border: "none",
              boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
            }}
          >
            {/* Header Section */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div
                style={{
                  backgroundColor: "#FDEAEA",
                  padding: "6px 14px",
                  borderRadius: "6px",
                  fontWeight: "600",
                  color: "#A7080A",
                }}

                id={`judge-${judgeName?.replace(/\s+/g, "-")}-name`}
              >
                Judge: {judgeName}
              </div>

              <button
                id={`judge-${judgeName?.replace(/\s+/g, "-")}-export`}
                onClick={() => handleExportPDF(judgeName || "Unknown")}
                style={{
                  backgroundColor: "#A7080A",
                  color: "white",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Export PDF
              </button>
            </div>

            {/* Table */}
            {judgeEventScore?.submitted || !!judgeEventScore?.team_scores ? (
              <table style={{ width: "100%", borderCollapse: "collapse"}}>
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
                      Total (%)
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
                  {teams?.map((team) => (
                    <TeamRow
                      key={team.id}
                      team_name={team.name}
                      criteria={
                        judgeEventScore.team_scores?.find(
                          (ts) => parseFloat(ts.team_id) == team.id
                        )?.criterias
                      }
                      criteria_count={eventCriteria.length}
                      rank={
                        judgeTeamRank?.find(
                          (teamRank) =>
                            parseFloat(teamRank.judgedEventTeamScore.team_id) ==
                            team.id
                        )?.rank
                      }
                    />
                  ))}
                </tbody>
              </table>
            ) : (
              <h5>No Response Yet</h5>
            )}
          </div>
        );
      })}
    </div>
  );
};

// 👇 TeamRow (unchanged except type safety)
interface TeamRowProp {
  team_name: string;
  criteria_count: number;
  criteria: JudgeEventCriteriaScore[] | undefined;
  rank: number | undefined;
}

const TeamRow = ({ team_name, criteria, criteria_count, rank }: TeamRowProp) => {
  const [totalScore, setTotalScore] = useState(0);

  useEffect(() => {
    let score = 0;
    criteria?.forEach((c) => {
      score += c.score;
    });
    setTotalScore(score);
  }, [criteria]);

  return (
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

      {!criteria || !rank ? (
        <td colSpan={criteria_count + 2}>No scores for this team</td>
      ) : (
        <>
          {criteria?.map((c, i) => (
            <td
              key={i}
              style={{
                border: "none",
                padding: "10px 16px",
                textAlign: "center",
              }}
            >
              {c.score}
            </td>
          ))}
          <td
            style={{
              border: "none",
              padding: "10px 16px",
              textAlign: "center",
            }}
          >
            {totalScore}%
          </td>
          <td
            style={{
              border: "none",
              padding: "10px 16px",
              textAlign: "center",
              fontWeight: "600",
            }}
          >
            {rank}
          </td>
        </>
      )}
    </tr>
  );
};
