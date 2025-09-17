import React, { useRef, useState, useEffect } from 'react';
import { Card, CardBody, CardHeader, Col, Container, Row } from 'react-bootstrap';
import { Edit, People, Trash } from 'iconsax-reactjs';
import {
  draggable,
  dropTargetForElements,
  monitorForElements,
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { reorder as pdndReorder } from '@atlaskit/pragmatic-drag-and-drop/reorder';
import { motion } from 'framer-motion'; // ✅ Added Framer Motion

import { BackButton } from '../../../components/BackButton';
import { Header } from '../../../components/Header';
import { RedButton } from '../../../components/RedButton';
import { NewTeamForm } from './NewTeamForm';
import { EditTeamForm } from './EditTeamForm';
import type { TeamInfo } from './NewTeamForm';
import style from './TeamManagement.module.css';

export const TeamManagement = () => {
  const generatedTeamCountRef = useRef<number>(0);
  const [teamInfos, setTeamInfos] = useState<TeamInfo[]>([]);
  const [editTeam, setEditTeam] = useState<TeamInfo>();
  const [isReorderMode, setIsReorderMode] = useState(false);

  const itemRefs = useRef<Record<number, HTMLElement | null>>({});

  // ✅ Setup drag+drop when reorder mode is active
  useEffect(() => {
    if (!isReorderMode) return;

    const cleanups: Array<() => void> = [];

    teamInfos.forEach(team => {
      const el = itemRefs.current[team.id];
      if (!el) return;

      cleanups.push(
        draggable({
          element: el,
          getInitialData: () => ({ id: team.id }), 
        }),
      );

      cleanups.push(
        dropTargetForElements({
          element: el,
          getData: () => ({ id: team.id }), 
        }),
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
            return pdndReorder({
              list: prev,
              startIndex,
              finishIndex,
            });
          });
        }
      },
    });
    cleanups.push(cleanupMonitor);

    return () => {
      cleanups.forEach(fn => fn());
    };
  }, [isReorderMode, teamInfos]);

  return (
    <>
      <Header>
        <BackButton />
      </Header>

      <div className="d-flex w-100 flex-column align-items-center">
        <div className="w-100 d-flex justify-content-center">
          <h1 className="my-5 fw-bold">Team Management</h1>
        </div>
      </div>

      <Container>
        <Row>
          {/* Team List */}
          <Col xs={8}>
            <Card>
              <CardBody className="px-4 py-0">
                <div className="d-flex flex-row w-100 align-items-center">
                  <People size="32" color="#000" className="me-3 my-4" />
                  <h4 className="my-4">
                    Registered Teams ({teamInfos.length})
                  </h4>
                  <RedButton
                    className="my-3 ms-auto"
                    onClick={() => setIsReorderMode(prev => !prev)}
                    style={{
                      height: '35px',
                      display: 'inline-flex',
                      padding: '6px 10px',
                      justifyContent: 'center',
                      transition: 'background-color 0.3s ease',
                      maxWidth: '120px',
                    }}
                  >
                    {isReorderMode ? 'Done Reordering' : 'Reorder'}
                  </RedButton>
                </div>

                <div className={style['team-list']}>
                  {teamInfos.map(teamInfo => (
                    <TeamItem
                      key={teamInfo.id}
                      ref={el => (itemRefs.current[teamInfo.id] = el)}
                      name={teamInfo.name}
                      onEdit={() => setEditTeam(teamInfo)}
                      onDelete={() =>
                        setTeamInfos(prev =>
                          prev.filter(t => t.id !== teamInfo.id),
                        )
                      }
                      isReorderMode={isReorderMode}
                    />
                  ))}
                </div>
              </CardBody>
            </Card>
          </Col>

          {/* New or Edit Team Form */}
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
    // ✅ motion.div added for animation
    <motion.div
      ref={ref}
      layout // 
      initial={{ opacity: 0, y: 20 }} // 
      animate={{
        opacity: 2,
        y: 0,
        scale: isReorderMode ? 1.05 : 1, // ✅ animate scale when reorder mode toggled
      }}
      exit={{ opacity: 0, y: -20 }} // ✅ exit animation
      transition={{ duration: 0.3, ease: 'easeInOut' }} // ✅ smoother animation
    >
      <Card
        className={`my-3 ${style['draggable-item']}`}
        style={{ borderRadius: '12px' }}
      >
        <CardHeader
          className="d-flex justify-content-between align-items-center"
          style={{
            backgroundColor: '#F9F9F9',
            borderBottom: 'none',
            borderRadius: '12px',
          }}
        >
          {/* ✅ removed index/ordering display */}
          <h4 className="m-2">{name}</h4>

          <div className="d-flex flex-row">
            <Card className="p-1 mx-1" onClick={onEdit}>
              <Edit size="16" color="#000" />
            </Card>
            <Card className="p-1 mx-1" onClick={onDelete}>
              <Trash size="16" color="#A7080A" />
            </Card>
          </div>
        </CardHeader>
      </Card>
    </motion.div>
  ),
);

TeamItem.displayName = 'TeamItem';
