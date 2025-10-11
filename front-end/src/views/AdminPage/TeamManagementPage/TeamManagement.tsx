import React, { useRef, useState, useEffect } from 'react';
import { Card, CardBody, CardHeader, Col, Container, Row } from 'react-bootstrap';
import { Edit, People, Trash } from 'iconsax-reactjs';
import {
  draggable,
  dropTargetForElements,
  monitorForElements,
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { reorder as pdndReorder } from '@atlaskit/pragmatic-drag-and-drop/reorder';
import { motion } from 'framer-motion';
import axios from 'axios';

import { BackButton } from '../../../components/BackButton';
import { Header } from '../../../components/Header';
import { RedButton } from '../../../components/RedButton';
import { NewTeamForm } from './NewTeamForm';
import { EditTeamForm } from './EditTeamForm';
import style from './TeamManagement.module.css';
import type { ITeamModel } from '../../../models/TeamModels';
import { TeamsServiceProvider } from '../../../api/TeamsServiceProvider';

export const TeamManagement = () => {
  const generatedTeamCountRef = useRef<number>(0);
  const [teamInfos, setTeamInfos] = useState<ITeamModel[]>([]);
  const [editTeam, setEditTeam] = useState<ITeamModel>();
  const [isReorderMode, setIsReorderMode] = useState(false);
  const itemRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const [reload, setReload] = useState(0);

  // Fetch teams on load
  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const teams = await TeamsServiceProvider.getAllTeams();
        setTeamInfos(teams);
        generatedTeamCountRef.current = teams.length;
      } catch (err) {
        console.error("Failed to fetch teams", err);
      }
    };
    fetchTeams();
  }, [reload]);

  // Drag and drop reorder (local only)
  useEffect(() => {
    if (!isReorderMode) return;

    const cleanups: Array<() => void> = [];
    teamInfos.forEach(team => {
      const el = itemRefs.current[team.id!];
      if (!el) return;

      cleanups.push(
        draggable({ element: el, getInitialData: () => ({ id: team.id }) })
      );
      cleanups.push(
        dropTargetForElements({ element: el, getData: () => ({ id: team.id }) })
      );
    });

    const cleanupMonitor = monitorForElements({
      onDrop: ({ source, location }) => {
        const startId = source?.data?.id;
        const finishId = location?.current?.dropTargets[0]?.data?.id;
        if (typeof startId === 'number' && typeof finishId === 'number' && startId !== finishId) {
          setTeamInfos(prev => {
            const startIndex = prev.findIndex(t => t.id === startId);
            const finishIndex = prev.findIndex(t => t.id === finishId);
            return pdndReorder({ list: prev, startIndex, finishIndex });
          });
        }
      },
    });
    cleanups.push(cleanupMonitor);

    return () => cleanups.forEach(fn => fn());
  }, [isReorderMode, teamInfos]);

  const handleDelete = async (id: number) => {

    let shouldDelete = confirm("Are you sure you want to delete this team?");
    
    if(shouldDelete){
      try{
        const response = await TeamsServiceProvider.deleteTeam(id);
        if(response['status'] == 'success') alert("Deleted team succesfully");
        //add prompt here
      }catch(e : any){
        console.log(e);
      }
    }

    setReload(prev=>prev+1);

  };

  return (
    <>
      <Header><BackButton /></Header>
      <div className="d-flex w-100 flex-column align-items-center">
        <div className="w-100 d-flex justify-content-center">
          <h1 className="my-5 fw-bold">Team Management</h1>
        </div>
      </div>

      <Container>
        <Row>
          <Col xs={8}>
            <Card>
              <CardBody className="px-4 py-0">
                <div className="d-flex flex-row w-100 align-items-center">
                  <People size="32" color="#000" className="me-3 my-4" />
                  <h4 className="my-4">Registered Teams ({teamInfos.length})</h4>
                  <RedButton
                    className="my-3 ms-auto"
                    onClick={() => setIsReorderMode(prev => !prev)}
                    style={{ height: '35px', padding: '6px 10px', maxWidth: '200px', minWidth:'200px'}}
                  >
                    {isReorderMode ? 'Done Reordering' : 'Reorder'}
                  </RedButton>
                </div>

                <div className={style['team-list']}>
                  {teamInfos.map(teamInfo => (
                    <TeamItem
                      key={teamInfo.id}
                      ref={el => { itemRefs.current[teamInfo.id!] = el; }}
                      name={teamInfo.name}
                      onEdit={() => setEditTeam(teamInfo)}
                      onDelete={() => handleDelete(teamInfo.id!)}
                      isReorderMode={isReorderMode}
                    />
                  ))}
                </div>
              </CardBody>
            </Card>
          </Col>

          <Col xs={4}>
            {editTeam ? (
              <EditTeamForm
                team={editTeam}
                currentTeams={teamInfos}
                setCurrentTeams={setTeamInfos}
                onFinishEdit={() => setEditTeam(undefined)}
              />
            ) : (
              <NewTeamForm
                setCurrentTeams={setTeamInfos}
                currentTeams={teamInfos}
                teamGenerateCountRef={generatedTeamCountRef}
              />
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
};

interface TeamItemProps {
  name: string;
  onEdit: () => void;
  onDelete: () => void;
  isReorderMode: boolean;
}

const TeamItem = React.forwardRef<HTMLDivElement, TeamItemProps>(
  ({ name, onEdit, onDelete, isReorderMode }, ref) => (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, scale: isReorderMode ? 1.05 : 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <Card className={`my-3 ${style['draggable-item']}`} style={{ borderRadius: '12px' }}>
        <CardHeader className="d-flex justify-content-between align-items-center" style={{ backgroundColor: '#F9F9F9', borderBottom: 'none', borderRadius: '12px' }}>
          <h4 className="m-2">{name}</h4>
          <div className="d-flex flex-row">
            <Card className="p-1 mx-1" onClick={onEdit}><Edit size="16" color="#000" /></Card>
            <Card className="p-1 mx-1" onClick={onDelete}><Trash size="16" color="#A7080A" /></Card>
          </div>
        </CardHeader>
      </Card>
    </motion.div>
  )
);
TeamItem.displayName = 'TeamItem';
