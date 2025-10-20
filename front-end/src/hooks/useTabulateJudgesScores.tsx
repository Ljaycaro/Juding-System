import { useEffect, useState } from "react";
import type { IEventModel, IEventCriteriaModel } from "../models/EventModels";
import type { JudgeModel, JudgeEventModel } from "../models/JudgeModels";
import type { ITeamModel } from "../models/TeamModels";
import { EventsServiceProvider } from "../api/EventsServiceProvider";
import { JudgeServiceProvider } from "../api/JudgeServiceProvider";
import { TeamsServiceProvider } from "../api/TeamsServiceProvider";
import { useAutoRequest } from "./useAutoRequest";

export const useTabulateJudgesScores = (event_id: string) => {
  const [error, setError] = useState<string>("");
  const [event, setEvent] = useState<IEventModel>();
  const [judges, setJudges] = useState<JudgeModel[] | null>(null);
  const [teams, setTeams] = useState<ITeamModel[]>([]);
  const [eventCriteria, setEventCriteria] = useState<IEventCriteriaModel[]>([]);
  const [judgeEventScores, setJudgeEventScores] = useState<JudgeEventModel[]>(
    []
  );
  const {reload} = useAutoRequest(4000);
  const [loading, setLoading] = useState(true);

  const fetchEvent = async () => {
    try {
      const event = await EventsServiceProvider.getEvent(event_id);
      setEvent(event);
      setEventCriteria(event!.criteria);
    } catch (e: any) {
      console.error(e);
      setError(e.message);
    }
  };

  const fetchJudges = async () => {
    try {
      console.info(event);
      const judges = (await EventsServiceProvider.getJudgesForEvent(
        event?.id.toString()
      )) as JudgeModel[];

      setJudges(judges);
    } catch (e: any) {
      console.error(e);
      setError(e.message);
    }
  };

  const fetchTeams = async () => {
    try {
      const teams = await TeamsServiceProvider.getAllTeams();
      console.log(teams);
      setTeams(teams);
    } catch (e: any) {
      console.error(e);
      setError(e.message);
    }
  };

  const fetchJudgeEventScores = async () => {
    try {
      const scores = await Promise.all(
        judges?.map(async (judge) => {
          return JudgeServiceProvider.getJudgeEventScore(
            judge.id.toString(),
            event?.id.toString()
          );
        })
      );

      // Filter out null/undefined results
      setJudgeEventScores(scores.filter(Boolean) as JudgeEventModel[]);
      setLoading(false);
    } catch (e: any) {
      console.error(e);
      setError(e.message);
    }
  };

    useEffect(() => {
        const loadAll = async () => {
            try {
                await fetchEvent();
                await fetchTeams();
            } catch (e: any) {
                setError(e.message);
            }
        };
        loadAll();
    }, [reload]);


  useEffect(() => {
    if (!!event) fetchJudges();
  }, [event]);

  useEffect(() => {
    if (event && (judges != null)) fetchJudgeEventScores();
  }, [judges, event]);

  return {
    event,
    teams,
    judges,
    eventCriteria,
    judgeEventScores,
    loading,
    error,
  };
};
