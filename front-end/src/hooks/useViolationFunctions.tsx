import { useEffect, useState } from "react";
import type { AppliedViolation, ViolationModel } from "../models/ViolationModels";
import { ViolationServiceProvider } from "../api/ViolationServiceProvider";
import type { ITeamModel } from "../models/TeamModels";
import type { IEventModel } from "../models/EventModels";
import { useAutoRequest } from "./useAutoRequest";

export interface TeamViolationDeduction {
  [team_id : number] : { violation_ids : number[], totalDeduction : number};
}

export const useViolationFunctions = (event : IEventModel) => {

    const [teamViolations, setTeamViolations] = useState<TeamViolationDeduction>({});
    const [violationsList, setViolationsList] = useState<ViolationModel[]>([]);
    const [openModalIndex, setOpenModalIndex] = useState<number | null>(null);
    const {reload} = useAutoRequest(4000);

    useEffect( () => {

      if(!!event) fetchViolations(event);
    }, [event, reload])
    
    const fetchViolations = async (event : IEventModel) => {
      try {
        const allViolations = await ViolationServiceProvider.getViolations();
        setViolationsList(allViolations);
        console.log(allViolations);
        const savedTeamViolations = await ViolationServiceProvider.getEventTeamViolation(event.id);  

        let teamDeductions : TeamViolationDeduction = {};

        const getViolationDeduction = (violation_id : number) => {
          return allViolations.find(violation => violation.id == violation_id).deduction;
        }
      
      
        
        savedTeamViolations?.forEach( ( violations ) => {
          if(!teamDeductions[violations.team_id]){
            teamDeductions[violations.team_id] = {
              violation_ids : [violations.violation_id],
              totalDeduction : getViolationDeduction(violations.violation_id)
            }
          }
          
          else{
            teamDeductions[violations.team_id].violation_ids.push(violations.violation_id);
            teamDeductions[violations.team_id].totalDeduction += getViolationDeduction(violations.violation_id);
          }


        });

        console.warn(teamDeductions);
        setTeamViolations(teamDeductions);


      } catch (err) {
        console.error( err.message);
      }
    };

    const handleAddViolation = async ( index: number, selectedViolations: number[], teams : ITeamModel[], event : IEventModel ) => {
        const team = teams[index];
        if (!team) return;

        setOpenModalIndex(null);

        try {
            console.warn(selectedViolations)
            await ViolationServiceProvider.saveTeamViolations(selectedViolations.map( violation => ({
                event_id: event.id,
                team_id: team.id,
                violation_id: violation
            } as AppliedViolation)));
        } catch (err) {
            console.error("Failed to save team violations", err);
        }
    };



    return {teamViolations, violationsList, openModalIndex, setOpenModalIndex, fetchViolations, handleAddViolation}
}