import { useEffect, useRef, useState } from "react";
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
 type ConsolidatedRow,
 type JudgeTeamRank,
 type OverallTeamRank,
} from "../../hooks/useRankTeam";
import type { ViolationModel } from "../../models/ViolationModels";
import { ViolationServiceProvider } from "../../api/ViolationServiceProvider";
import { ConfirmPopupModal } from "../../components/PopupModal";
import { useNavigate } from "react-router-dom";
import { type TeamViolationDeduction, useViolationFunctions } from "../../hooks/useViolationFunctions";
import { useConsolidatedReportExport } from "../../hooks/useConsolidatedReportExport";

type Props = {
 event: IEventModel;
 judges: JudgeModel[];
 teams: ITeamModel[];
 eventCriteria: IEventCriteriaModel[];
 judgeEventScores: JudgeEventModel[];
 teamViolations : TeamViolationDeduction,
 violationList : ViolationModel[],
  handleAddViolation,
  openModalIndex,
  setOpenModalIndex
};

export const TabulatorCombined = ({ event, judges, teams, eventCriteria, judgeEventScores, teamViolations, violationList, handleAddViolation, openModalIndex, setOpenModalIndex}: Props) => {

  const [selectedTeamIdViolationModal, setSelectedTeamIdViolationModal] = useState<number>();
  const [judgeTeamRanks, setJudgeTeamRanks] = useState<JudgeTeamRank[]>([]);
  const [overallTeamRanksInitial, setOverallTeamRanksInitial] = useState<ConsolidatedRow[]>([]);
  //const [overallTeamRanksFinal, setOverallTeamRanksFinal] = useState<ConsolidatedRow[]>([]);
  const [isAcademicEvent, setIsAcademicEvent] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const {_rankTeams, _overallTeamRank, _calculateAcademicCombined, _calculateSocioCombined} = useRankTeam();
  const { handleSaveRedirect, handleExportPDF } = useConsolidatedReportExport();
  const navigate = useNavigate();
  const [showViolationNames, setShowViolationNames] = useState<boolean>(false);

  useEffect( () => {
    const teamRanksPerJudge = judges?.flatMap(judge=>_rankTeams(judge.id, judgeEventScores?.find(score=> parseFloat(score.judge_id) == judge.id)?.team_scores));
    
    setJudgeTeamRanks(teamRanksPerJudge);
    const isAcademicEvent = event.event_type == 'Academic Events';
    setIsAcademicEvent(isAcademicEvent);

    const overallTeamRanksInitial = isAcademicEvent ? _calculateAcademicCombined(event, judges, teamRanksPerJudge, teamViolations) : _calculateSocioCombined(event, judges, teamRanksPerJudge);
    setOverallTeamRanksInitial(overallTeamRanksInitial);

    // const overallTeamRanksFinal = _calculateAcademicCombined(event, overallTeamRanksInitial, teamViolations);
    // setOverallTeamRanksFinal(overallTeamRanksFinal);
  }, [judges, teams, eventCriteria, judgeEventScores]);



  function showViolation(): void {
    setShowViolationNames(true);
  }

  function hideViolation(): void {
    setShowViolationNames(false);
  }

 return (
  <div>
   <div id="pdf-content">
    <div
     id="pdf-header"
     className={styles["pdf-header"]}>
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

                const initialRank = initialTeamRank?.initial_rank;

                // const teamViolationData = teamViolations[team.id];
                // const totalDeduction = teamViolationData?.totalDeduction ?? 0;


                //const finalTeamRankingAndScore = overallTeamRanksFinal?.find( (rank) => rank.team_id == team.id);
                
                //const finalTotal = finalTeamRankingAndScore?.total_points;
                //const finalRank = finalTeamRankingAndScore?.team_rank;

                const finalTotal = initialTeamRank?.final_total_points;
                const finalRank = isAcademicEvent ? initialTeamRank?.final_rank : initialTeamRank?.initial_rank;

                //let hasScores = !!judgeTeamRanks?.find(rank => rank.judge_id == judges[2].id && team.id == parseFloat(rank.judgedEventTeamScore.team_id));

                let hasScores = judgeTeamRanks?.filter( rank => parseFloat(rank.judgedEventTeamScore.team_id) == team.id).length == judges.length;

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

                          <td><b>{isAcademicEvent ? (initialTeamRank?.sum_of_ranks_judge ?? 'N/A') : `${(initialTeamRank?.initial_total_points ?? 0).toFixed(2)}%`}</b></td>
                          {
                            isAcademicEvent ? 
                            <>
                              <td>{initialRank}</td>
                              <td className="text-center">
                                <button
                                  onClick={() => {setOpenModalIndex(idx); setSelectedTeamIdViolationModal(team.id)}}
                                  className="btn p-2 border-0 bg-transparent"
                                >
                                  { !showViolationNames ? <AddCircle size="22" /> : 
                                    <>
                                      <p style={{fontSize : '12px', whiteSpace: "pre-line", color : 'red'}}>{!!teamViolations[team.id] ? `${teamViolations[team.id]?.violation_ids?.map( vId => violationList?.find(v => v.id == vId)?.violationName)?.join('\n')}` : ''}</p>
                                    </>
                                  }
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

   {/* Action Buttons */}
   <div className={styles.actionButtons}>
    <button
     onClick={() => handleExportPDF(judges, showViolation, hideViolation)}
     className={styles.exportBtn}>
     Export PDF
    </button>
    <button
     className={styles["open-button"]}
     onClick={() => setShowConfirmModal(true)}>
     Save
    </button>
   </div>

   {openModalIndex !== null && (
    <AddViolationOverlay
     onClose={() => setOpenModalIndex(null)}
     team_id={selectedTeamIdViolationModal}
     team_violation={teamViolations}
     violations={violationList ?? []}
     onSave={(violations) => handleAddViolation(openModalIndex, violations, teams, event)}
    />
   )}

   {showConfirmModal && (
    <ConfirmPopupModal
     title="Confirmation"
     description="Are you sure you want to go back to the dashboard? Violations are already saved."
     onConfirm={handleSaveRedirect}
     onCancel={() => setShowConfirmModal(false)}
    />
   )}
  </div>
 );
};
