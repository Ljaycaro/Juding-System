import { useEffect, useState } from "react";
import { AddCircle } from "iconsax-reactjs";
import html2pdf from "html2pdf.js";
import styles from "./TabulatorDashboard.module.css";
import { AddViolationOverlay } from "./AddViolationOverlay";
import {
  type IEventModel,
  type IEventCriteriaModel,
  MajorEventScore,
  MinorEventScore,
} from "../../models/EventModels";
import type { JudgeModel, JudgeEventModel } from "../../models/JudgeModels";
import type { ITeamModel } from "../../models/TeamModels";
import {
  useRankTeam,
  type JudgeTeamRank,
  type OverallTeamRank,
} from "../../hooks/useRankTeam";

type Props = {
  event: IEventModel;
  judges: JudgeModel[];
  teams: ITeamModel[];
  eventCriteria: IEventCriteriaModel[];
  judgeEventScores: JudgeEventModel[];
};

export const TabulatorCombined = ({
  event,
  judges,
  teams,
  eventCriteria,
  judgeEventScores,
}: Props) => {
  const [openModalIndex, setOpenModalIndex] = useState<number | null>(null);
  const [judgeTeamRanks, setJudgeTeamRanks] = useState<JudgeTeamRank[]>([]);
  const [overallTeamRanksInitial, setOverallTeamRanksInitial] = useState<
    OverallTeamRank[]
  >([]);

  const { _rankTeams, _overallTeamRank } = useRankTeam();

  useEffect(() => {
    const teamRanksPerJudge = judges?.flatMap((judge) =>
      _rankTeams(
        judge.id,
        judgeEventScores?.find(
          (score) => parseFloat(score.judge_id) == judge.id
        )?.team_scores
      )
    );

    setJudgeTeamRanks(teamRanksPerJudge);
    const overallTeamRanks = _overallTeamRank(teamRanksPerJudge);
    setOverallTeamRanksInitial(overallTeamRanks);
  }, [judges, teams, eventCriteria, judgeEventScores]);

  const handleAddViolation = (index: number, violations: string[]) => {
    // reserved for violation logic
  };

  // 🧾 PDF Export Function
  const handleExportPDF = () => {
    const eventTitle = event?.event_name || "Event Report";
    const element = document.getElementById("pdf-content");
    const header = document.getElementById("pdf-header");
    const footer = document.getElementById("pdf-footer");

    if (header) header.style.display = "block";
    if (footer) footer.style.display = "block";

    const options = {
      margin: 0.5,
      filename: `${eventTitle}_Results.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "landscape" },
    };

    if (element) {
      (html2pdf() as any)
        .set(options)
        .from(element)
        .save()
        .then(() => {
          if (header) header.style.display = "none";
          if (footer) footer.style.display = "none";
        });
    }
  };

  return (
    <div>
      <div id="pdf-content" style={{ position: "relative" }}>
        {/* Hidden header (only visible in PDF export) */}
        <div
          id="pdf-header"
          style={{
            display: "none",
            textAlign: "center",
            marginBottom: "20px",
            borderBottom: "2px solid #A7080A",
            paddingBottom: "10px",
          }}
        >
          <h2 style={{ color: "#A7080A", marginBottom: "5px" }}>
            {event.event_name}
          </h2>
          <p style={{ margin: 0 }}>
            <strong>Event Type:</strong> {event.event_type}
          </p>
          <p style={{ margin: 0 }}>
            <strong>Event Category:</strong> {event.event_level}
          </p>
        </div>

        {/* Table Section */}
        <div className={`${styles["table-container"]}`}>
          <table className="table table-borderless mb-0 align-middle">
            <thead>
              <tr>
                <th>Team</th>
                {judges?.map((judge) => (
                  <th key={judge.id}>{judge.name}</th>
                ))}
                <th>Total</th>
                <th>Initial Rank</th>
                <th>Violation</th>
                <th>Final Total (PTS)</th>
                <th className="text-danger">Final Rank</th>
              </tr>
            </thead>
            <tbody>
              {teams?.map((team, idx) => {
                const initialTeamRank = overallTeamRanksInitial?.find(
                  (rank) => rank.team_id == team.id
                );
                const initialRank = initialTeamRank?.team_rank;
                const finalTotal =
                  (event.event_level == "Major"
                    ? MajorEventScore[initialTeamRank?.team_rank]
                    : MinorEventScore[initialTeamRank?.team_rank]) ?? 0;
                const finalRank = initialTeamRank?.team_rank;

                let hasScores = !!judgeTeamRanks?.find(
                  (rank) =>
                    rank.judge_id == judges[0].id &&
                    team.id ==
                      parseFloat(rank.judgedEventTeamScore.team_id)
                );

                return (
                  <tr key={idx}>
                    <td>{team.name}</td>

                    {!hasScores ? (
                      <td colSpan={judges.length + 5}>No scores available</td>
                    ) : (
                      <>
                        {judges?.map((judge) => {
                          const teamRank = judgeTeamRanks?.find(
                            (rank) =>
                              rank.judge_id == judge.id &&
                              team.id ==
                                parseFloat(rank.judgedEventTeamScore.team_id)
                          );
                          return <td key={judge.id}>{teamRank?.rank ?? "-"}</td>;
                        })}

                        <td>
                          <b>{initialTeamRank?.sum_of_ranks ?? "-"}</b>
                        </td>
                        <td>{initialRank}</td>

                        {/* Add Violation Button */}
                        <td className="text-center">
                          <button
                            onClick={() => setOpenModalIndex(idx)}
                            className="btn p-2 border-0 bg-transparent"
                          >
                            <AddCircle size="22" />
                          </button>
                        </td>

                        <td>{finalTotal} pts</td>
                        <td className="fw-bold text-danger">{finalRank}</td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer for PDF signatures and date */}
        <div
          id="pdf-footer"
          style={{
            display: "none",
            marginTop: "40px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginBottom: "40px",
            }}
          >
            <div style={{ width: "25%", textAlign: "center" }}>
              <hr style={{ borderTop: "1px solid #000" }} />
              <p>Judge 1</p>
            </div>
            <div style={{ width: "25%", textAlign: "center" }}>
              <hr style={{ borderTop: "1px solid #000" }} />
              <p>Judge 2</p>
            </div>
            <div style={{ width: "25%", textAlign: "center" }}>
              <hr style={{ borderTop: "1px solid #000" }} />
              <p>Judge 3</p>
            </div>
          </div>

          <div style={{ width: "40%", margin: "0 auto", textAlign: "center" }}>
            <hr style={{ borderTop: "1px solid #000" }} />
            <p>COA Representative</p>
          </div>

          <p style={{ marginTop: "20px", fontSize: "12px", color: "#555" }}>
            Printed on: {new Date().toLocaleString()}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className={styles.actionButtons}>
        <button onClick={handleExportPDF} className={styles.exportBtn}>
          Export PDF
        </button>
        <button className={styles["open-button"]}>Save</button>
      </div>

      {/* Overlay Modal */}
      {openModalIndex !== null && (
        <AddViolationOverlay
          onClose={() => setOpenModalIndex(null)}
          onSave={(violations) => handleAddViolation(openModalIndex, violations)}
        />
      )}
    </div>
  );
};
