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
import type { ViolationModel } from "../../models/ViolationModels";
import { ViolationServiceProvider } from "../../api/ViolationServiceProvider";
import { ConfirmPopupModal } from "../../components/PopupModal";
import { useNavigate } from "react-router-dom";

type Props = {
 event: IEventModel;
 judges: JudgeModel[];
 teams: ITeamModel[];
 eventCriteria: IEventCriteriaModel[];
 judgeEventScores: JudgeEventModel[];
};

export const TabulatorCombined = ({ event, judges, teams, eventCriteria, judgeEventScores }: Props) => {


  const [openModalIndex, setOpenModalIndex] = useState<number | null>(null);
  const [judgeTeamRanks, setJudgeTeamRanks] = useState<JudgeTeamRank[]>([]);
  const [overallTeamRanksInitial, setOverallTeamRanksInitial] = useState<OverallTeamRank[]>([]);
  const [isAcademicEvent, setIsAcademicEvent] = useState(false);
  const [violationsList, setViolationsList] = useState<ViolationModel[]>([]);
  const [teamViolations, setTeamViolations] = useState<{[teamId: number]: { violations: string[]; totalDeduction: number }}>({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const {_rankTeams, _overallTeamRank} = useRankTeam();
  const navigate = useNavigate();

  useEffect( () => {
    const teamRanksPerJudge = judges?.flatMap(judge=>_rankTeams(judge.id, judgeEventScores?.find(score=> parseFloat(score.judge_id) == judge.id)?.team_scores));
    
    setJudgeTeamRanks(teamRanksPerJudge);
    const isAcademicEvent = event.event_type == 'Academic Events';
    const overallTeamRanks = _overallTeamRank(teamRanksPerJudge, isAcademicEvent);
    setIsAcademicEvent(isAcademicEvent);
    setOverallTeamRanksInitial(overallTeamRanks);

    const fetchViolations = async () => {
   try {
      const allViolations = await ViolationServiceProvider.getViolations();
      setViolationsList(allViolations);

      const savedTeamViolations =
      (await ViolationServiceProvider.getTeamViolations(event.id)) || [];
      const mapped = savedTeamViolations.reduce((acc, t) => {
      const totalDeduction = t.violations.reduce((sum, vName) => {
        const violation = allViolations.find((v) => v.violationName === vName);
        return sum + (violation?.deduction ?? 0);
      }, 0);
      acc[t.team_id] = { violations: t.violations, totalDeduction };
      return acc;
      }, {} as { [teamId: number]: { violations: string[]; totalDeduction: number } });

      setTeamViolations(mapped);
    } catch (err) {
      console.error("Failed to fetch violations or team violations", err);
    }
    };
    fetchViolations();

  }, [judges, teams, eventCriteria, judgeEventScores]);

 const handleAddViolation = async (
  index: number,
  selectedViolations: string[]
 ) => {
  const team = teams[index];
  if (!team) return;

  const totalDeduction = selectedViolations.reduce((sum, vName) => {
   const violation = violationsList.find((v) => v.violationName === vName);
   return sum + (violation?.deduction ?? 0);
  }, 0);

  setTeamViolations((prev) => ({
   ...prev,
   [team.id]: { violations: selectedViolations, totalDeduction },
  }));

  setOpenModalIndex(null);

  try {
   await ViolationServiceProvider.saveTeamViolations({
    event_id: event.id,
    team_id: team.id,
    violations: selectedViolations,
   });
  } catch (err) {
   console.error("Failed to save team violations", err);
  }
 };

 const handleExportPDF = () => {
  const eventTitle =
   document.querySelector("h2")?.textContent || "Event Report";
  const element = document.getElementById("pdf-content");

  const header = document.getElementById("pdf-header");
  if (header) header.style.display = "block";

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
    });
  }
 };

 const finalTotalsWithTeams = teams.map((team) => {
  const initialTeamRank = overallTeamRanksInitial?.find(
   (rank) => rank.team_id === team.id
  );
  const basePoints =
   (event.event_type === "Major"
    ? MajorEventScore[initialTeamRank?.team_rank]
    : MinorEventScore[initialTeamRank?.team_rank]) ?? 0;
  const totalDeduction = teamViolations[team.id]?.totalDeduction ?? 0;
  const finalTotal = basePoints - totalDeduction;
  return { teamId: team.id, finalTotal };
 });

 const sortedByPoints = finalTotalsWithTeams.sort(
  (a, b) => b.finalTotal - a.finalTotal
 );
 const finalRanks: { [teamId: number]: number } = {};
 sortedByPoints.forEach((t, idx) => (finalRanks[t.teamId] = idx + 1));

 const handleSaveRedirect = async () => {
  try {
   const finalData = teams.map((team) => ({
    team_id: team.id,
    final_total: finalTotalsWithTeams.find((t) => t.teamId === team.id)
     ?.finalTotal,
    final_rank: finalRanks[team.id],
    violations: teamViolations[team.id]?.violations || [],
   }));

   await ViolationServiceProvider.saveFinalResults(event.id, finalData);

   setShowConfirmModal(false);
   navigate("/tabulator/dashboard");
  } catch (err) {
   console.error("Failed to save final results", err);
  }
 };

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

                //const totalJudgesScoreInitial = (event.event_type == 'Major') ? MajorEventScore[initialTeamRank?.team_rank] : MinorEventScore[initialTeamRank?.team_rank];
                const initialRank = initialTeamRank?.team_rank;


                //Subtract violations!
                //initial teamRank for now...
                //console.info("EVENT Level: " + event.event_level);
                const teamViolationData = teamViolations[team.id];
                const totalDeduction = teamViolationData?.totalDeduction ?? 0;
                const initialPoints = (event.event_level == 'Major') ? MajorEventScore[initialTeamRank?.team_rank] : MinorEventScore[initialTeamRank?.team_rank] ?? 0;
                const finalTotal = (initialPoints - totalDeduction);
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

   {/* Action Buttons */}
   <div className={styles.actionButtons}>
    <button
     onClick={handleExportPDF}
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
     onSave={(violations) => handleAddViolation(openModalIndex, violations)}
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
