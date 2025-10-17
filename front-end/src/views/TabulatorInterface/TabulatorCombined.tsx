import { useEffect, useState } from "react";
import { AddCircle } from "iconsax-reactjs";
import html2pdf from "html2pdf.js";
import styles from "./TabulatorDashboard.module.css";
import { AddViolationOverlay } from "./AddViolationOverlay";
import { type IEventModel, type IEventCriteriaModel, MajorEventScore, MinorEventScore } from "../../models/EventModels";
import type { JudgeModel, JudgeEventModel } from "../../models/JudgeModels";
import type { ITeamModel } from "../../models/TeamModels";
import { useRankTeam, type JudgeTeamRank, type OverallTeamRank } from "../../hooks/useRankTeam";

type Props = {
  event : IEventModel
  judges : JudgeModel[]
  teams : ITeamModel[]
  eventCriteria : IEventCriteriaModel[]
  judgeEventScores : JudgeEventModel[]
};


export const TabulatorCombined = ({ event, judges, teams, eventCriteria, judgeEventScores }: Props) => {


  const [openModalIndex, setOpenModalIndex] = useState<number | null>(null);
  const [judgeTeamRanks, setJudgeTeamRanks] = useState<JudgeTeamRank[]>([]);
  const [overallTeamRanksInitial, setOverallTeamRanksInitial] = useState<OverallTeamRank[]>([]);
  const [isAcademicEvent, setIsAcademicEvent] = useState(false);
  const {_rankTeams, _overallTeamRank} = useRankTeam();

  useEffect( () => {
    const teamRanksPerJudge = judges?.flatMap(judge=>_rankTeams(judge.id, judgeEventScores?.find(score=> parseFloat(score.judge_id) == judge.id)?.team_scores));
    const isAcademicEvent = event.event_type == 'Academic Events';
    setJudgeTeamRanks(teamRanksPerJudge);
    setIsAcademicEvent(isAcademicEvent)
    const overallTeamRanks = _overallTeamRank(teamRanksPerJudge, isAcademicEvent);

    setOverallTeamRanksInitial(overallTeamRanks);
    
  }, [judges, teams, eventCriteria, judgeEventScores]);

  const handleAddViolation = (index: number, violations: string[]) => {
    // const updated = [...combinedData];
    // updated[index].violation = violations;
    // setCombinedData(updated);
    // setOpenModalIndex(null);
  };

  // PDF Export Function
  const handleExportPDF = () => {
    const eventTitle = document.querySelector("h2")?.textContent || "Event Report";
    const element = document.getElementById("pdf-content");

    const header = document.getElementById("pdf-header");
    if (header) header.style.display = "block"; // show only during export

    const options = {
      margin: 0.5,
      filename: `${eventTitle}_Results.pdf`,
      image: { type:"jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "landscape" },
    };

    if (element) {
      (html2pdf() as any)
        .set(options)
        .from(element)
        .save()
        .then(() => {
          if (header) header.style.display = "none"; // hide again after export
        });
    }
  };

  return (
    <div>
      <div id="pdf-content">
        {/* Hidden header for PDF only */}
        <div id="pdf-header" className={styles["pdf-header"]}>
          <h3 style={{ color: "#A7080A", fontWeight: "bold" }}>
            {document.querySelector("h2")?.textContent || "Event Title"}
          </h3>
        </div>

        {/* Table */}
        <div className={`${styles["table-container"]}`}>
          <table className="table table-borderless mb-0 align-middle">
            <thead>
              <tr>
                <th>Team</th>
                {
                  judges?.map( (judge) => {
                    return (<th>{judge.name}</th>);
                  })
                }
                <th>{isAcademicEvent ? 'Total' : 'Average Scores'}</th>
                {isAcademicEvent ? 
                  <>
                    <th>Initial Rank</th>
                    <th>Violation</th>
                    <th>Final Total (PTS)</th>
                  </>
                  : ''
                }
                <th className="text-danger">Final Rank</th>
              </tr>
            </thead>
            <tbody>
              {teams?.map((team, idx) => {
                const initialTeamRank = overallTeamRanksInitial?.find((rank) => rank.team_id == team.id);

                //const totalJudgesScoreInitial = (event.event_type == 'Major') ? MajorEventScore[initialTeamRank?.team_rank] : MinorEventScore[initialTeamRank?.team_rank];
                const initialRank = initialTeamRank?.team_rank;


                //Subtract violations!
                //initial teamRank for now...
                //console.info("EVENT Level: " + event.event_level);
                const finalTotal = ((event.event_level == 'Major') ? MajorEventScore[initialTeamRank?.team_rank] : MinorEventScore[initialTeamRank?.team_rank]) ?? 0;
                const finalRank = initialTeamRank?.team_rank;

                let hasScores = !!judgeTeamRanks?.find(rank => rank.judge_id == judges[0].id && team.id == parseFloat(rank.judgedEventTeamScore.team_id));
                return (
                  <>
                      
                    <tr key={idx}>
                      <td>{team.name}</td>
                    
                      {
                        !hasScores ? 
                        <td colSpan={judges.length + 5}>No scores available</td> : 
                      
                        <>
                          {
                          
                          judges?.map( (judge) => {
                            const teamRank = judgeTeamRanks?.find(rank => rank.judge_id == judge.id && team.id == parseFloat(rank.judgedEventTeamScore.team_id));
                            return (<td>{(!!teamRank) ? (isAcademicEvent ? teamRank?.rank : `${teamRank?.totalScore}%`) : '-'}</td>); //if socio, display percent_score
                          })
                          
                          }

                          <td><b>{isAcademicEvent ? initialTeamRank.sum_of_ranks : `${(initialTeamRank.total_score_all_judge / judges.length).toFixed(2)}%`}</b></td>
                          {
                            isAcademicEvent ? 
                            <>
                              <td>{initialRank}</td>
                              <td className="text-center">
                                <button
                                  onClick={() => setOpenModalIndex(idx)}
                                  className="btn p-2 border-0 bg-transparent"
                                >
                                  <AddCircle size="22" />
                                </button>

                              </td>

                              <td>{finalTotal} pts</td>
                          </>
                           : ''
                          }
                          <td className="fw-bold text-danger">{finalRank}</td>
                        </>
                      
                      }
                    </tr>
                
                  </>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Buttons (right side) */}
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
