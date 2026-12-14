import html2pdf from "html2pdf.js";
import type { ITeamModel } from "../models/TeamModels";
import { ViolationServiceProvider } from "../api/ViolationServiceProvider";
import { type IEventModel, MajorEventScore, MinorEventScore } from "../models/EventModels";
import type { JudgeModel } from "../models/JudgeModels";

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


    const handleExportPDF = (judges: JudgeModel[], showViolation : ()=>void, hideViolation : ()=>void) => {
        showViolation();
        const eventTitle = document.querySelector("h2")?.textContent || "Event Report";
        const element = document.getElementById("pdf-content");

        // Show header (if hidden)
        const header = document.getElementById("pdf-header");
        if (header) header.style.display = "block";

        // 🖋️ Create dynamic signatory section
        const signSection = document.createElement("div");
        signSection.id = "pdf-signatories";
        signSection.style.marginTop = "50px";
        signSection.style.textAlign = "center";
        signSection.style.display = "flex";
        signSection.style.flexDirection = 'column';
        signSection.style.justifyContent = 'center';
        signSection.style.gridTemplateColumns =
            judges.length > 3 ? "repeat(3, 1fr)" : `repeat(3, 1fr)`; // auto wrap if many judges
        signSection.style.gap = "40px";
        signSection.style.pageBreakInside = "avoid";

        let judgeCounter = 0;
        while(judgeCounter < judges.length){

            const sigDiv = document.createElement("div");
            sigDiv.style.display = "flex";
            sigDiv.style.flexDirection = 'row';
            sigDiv.style.alignItems = "center";
            sigDiv.style.justifyContent = "center";
            sigDiv.style.marginTop = "20px";

            for(let i = 0; i < 3; i++){
                if(judgeCounter >= judges.length) break;

                // Signature line
                const line = document.createElement("div");
                line.style.borderTop = "1px solid #000";
                line.style.maxWidth = "300px";
                line.style.minWidth = "300px";
                line.style.margin = '0px 10px 6px 10px';
                sigDiv.appendChild(line);

                const judgeNumber = document.createElement('p');
                judgeNumber.innerText = `Judge ${judgeCounter + 1}`;
                line.appendChild(judgeNumber);
                
                signSection.appendChild(sigDiv);

                judgeCounter++;

            }
        }

        // judges.forEach((judge, idx) => {
        //     const sigDiv = document.createElement("div");
        //     sigDiv.style.display = "flex";
        //     sigDiv.style.flexDirection = 'row';
        //     sigDiv.style.alignItems = "center";
        //     sigDiv.style.justifyContent = "center";
        //     sigDiv.style.marginTop = "20px";

        //     // Signature line
        //     const line = document.createElement("div");
        //     line.style.borderTop = "1px solid #000";
        //     line.style.maxWidth = "200px";
        //     line.style.minWidth = "200px";
        //     line.style.marginBottom = "6px";
        //     sigDiv.appendChild(line);

        //     const judgeNumber = document.createElement('p');
        //     judgeNumber.innerText = `Judge ${idx + 1}`;
        //     line.appendChild(judgeNumber);


            
        //     signSection.appendChild(sigDiv);
        // });

        // 🗓️ Add export date at the bottom
        const dateDiv = document.createElement("div");
        dateDiv.style.textAlign = "right";
        dateDiv.style.marginTop = "40px";
        dateDiv.style.fontSize = "12px";
        dateDiv.style.fontStyle = "italic";
        const now = new Date();
        dateDiv.textContent = `Exported on ${now.toLocaleString()}`;

        // Append signatories and date to content
        if (element) {
            element.appendChild(signSection);
            element.appendChild(dateDiv);
        }

        const options = {
            margin: 0.5,
            filename: `${eventTitle}_Results.pdf`,
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: "in", format: "letter", orientation: "landscape" }, // 📄 short bond paper, landscape
        };

        if (element) {
            (html2pdf() as any)
            .set(options)
            .from(element)
            .save()
            .then(() => {
                // Cleanup after export
                if (header) header.style.display = "none";
                signSection.remove();
                dateDiv.remove();
                hideViolation();
            })
            .catch((err: any) => {
                console.error("PDF Export failed:", err);
                // Ensure cleanup even if failed
                signSection.remove();
                dateDiv.remove();
                hideViolation();
            });
        }
    };



    return { handleSaveRedirect, handleExportPDF}
}