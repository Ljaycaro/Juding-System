import html2pdf from "html2pdf.js";
import type { ITeamModel } from "../models/TeamModels";
import { ViolationServiceProvider } from "../api/ViolationServiceProvider";
import { type IEventModel, MajorEventScore, MinorEventScore } from "../models/EventModels";

export const useConsolidatedReportExport = () => {
    const handleSaveRedirect = async (teams : ITeamModel[], event : IEventModel, setShowConfirmModal, teamViolations, overallTeamRanksInitial, navigate) => {

         const finalTotalsWithTeams = teams.map((team) => {

            const initialTeamRank = overallTeamRanksInitial?.find( (rank) => rank.team_id === team.id );
            const basePoints = (event.event_type === "Major" ? MajorEventScore[initialTeamRank?.team_rank]: MinorEventScore[initialTeamRank?.team_rank]) ?? 0;
            const totalDeduction = teamViolations[team.id]?.totalDeduction ?? 0;
            const finalTotal = basePoints - totalDeduction;
            return { teamId: team.id, finalTotal };

        });

        const sortedByPoints = finalTotalsWithTeams.sort( (a, b) => b.finalTotal - a.finalTotal );

        const finalRanks: { [teamId: number]: number } = {};

        sortedByPoints.forEach((t, idx) => (finalRanks[t.teamId] = idx + 1));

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

    const handleExportPDF = () => {
        const eventTitle = document.querySelector("h2")?.textContent || "Event Report";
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

    return { handleSaveRedirect, handleExportPDF}
}