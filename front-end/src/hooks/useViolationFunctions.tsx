import { useState } from "react";
import type { ViolationModel } from "../models/ViolationModels";
import { ViolationServiceProvider } from "../api/ViolationServiceProvider";
import type { ITeamModel } from "../models/TeamModels";
import type { IEventModel } from "../models/EventModels";

export const useViolationFunctions = () => {

    const [teamViolations, setTeamViolations] = useState<{[teamId: number]: { violations: string[]; totalDeduction: number }}>({});
    const [violationsList, setViolationsList] = useState<ViolationModel[]>([]);
    const [openModalIndex, setOpenModalIndex] = useState<number | null>(null);
    
    const fetchViolations = async (event : IEventModel) => {
      try {
        const allViolations = await ViolationServiceProvider.getViolations();
        setViolationsList(allViolations);

        const savedTeamViolations = (await ViolationServiceProvider.getTeamViolations(event.id)) || [];
        console.warn(savedTeamViolations);
        const mapped = savedTeamViolations?.reduce((acc, t) => {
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

    const handleAddViolation = async ( index: number, selectedViolations: string[], teams : ITeamModel[], event : IEventModel ) => {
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

    return {teamViolations, violationsList, openModalIndex, setOpenModalIndex, fetchViolations, handleAddViolation}
}