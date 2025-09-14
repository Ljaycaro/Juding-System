import React, { useRef, useState, useEffect } from 'react';
import { Card, CardBody, CardHeader, Col, Container, Row } from 'react-bootstrap';
import { Edit, People, Trash } from 'iconsax-reactjs';
import {
  draggable,
  dropTargetForElements,
  monitorForElements,
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { reorder as pdndReorder } from '@atlaskit/pragmatic-drag-and-drop/reorder';

import { BackButton } from '../../../components/BackButton';
import { Header } from '../../../components/Header';
import { RedButton } from '../../../components/RedButton';
import { NewTeamForm } from './NewTeamForm';
import type { TeamInfo } from './NewTeamForm';
import style from './TeamManagement.module.css';

export const TeamManagement = () => {
  const generatedTeamCountRef = useRef<number>(0);
  const [teamInfos, setTeamInfos] = useState<TeamInfo[]>([]);
  const [editTeam, setEditTeam] = useState<TeamInfo | undefined>(undefined);
  const [isReorderMode, setIsReorderMode] = useState<boolean>(false);

  const itemRefs = useRef<Record<number, HTMLElement | null>>({});

  // Setup drag+drop
  useEffect(() => {
    if (!isReorderMode) return;

    const cleanups: Array<() => void> = [];

    teamInfos.forEach((team, index) => {
      const el = itemRefs.current[team.id ?? index];
      if (!el) return;

      cleanups.push(
        draggable({
          element: el,
          getInitialData: () => ({ index, id: team.id }),
        }),
      );

      cleanups.push(
        dropTargetForElements({
          element: el,
          getData: () => ({ index }),
        }),
      );
    });

    // only one monitor, not per item
    const cleanupMonitor = monitorForElements({
      onDrop: ({ source, location }) => {
        const startIdx = source?.data?.index;
        const finishIdx = location?.current?.dropTargets[0]?.data?.index;

        if (
          typeof startIdx === 'number' &&
          typeof finishIdx === 'number' &&
          startIdx !== finishIdx
        ) {
          setTeamInfos(prev =>
            pdndReorder({
              list: prev,
              startIndex: startIdx,
              finishIndex: finishIdx,
            }),
          );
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
          <h1 className="my-5 bold">Team Management</h1>
        </div>
      </div>

      <Container>
        <Row>
          {/* Team List */}
          <Col xs={8} className="h-100">
            <Card>
              <CardBody className="px-4 py-0">
                <div className="d-flex flex-row w-100">
                  <People size="32" color="#000" className="me-3 my-4" />
                  <h4 className="my-4">
                    Registered Teams ({teamInfos.length})
                  </h4>
                  <RedButton
                    className="my-3"
                    onClick={() => setIsReorderMode(!isReorderMode)}
                    style={{
                      height: '35px',
                      display: 'inline-flex',
                      padding: '6px 10px',
                      marginLeft: 'auto',
                      justifyContent: 'center',
                      transition: 'background-color 0.3s ease',
                      maxWidth: '100px',
                    }}
                  >
                    {isReorderMode ? 'Done Reordering' : 'Reorder'}
                  </RedButton>
                </div>
                <div className={style['team-list']}>
                    {teamInfos.map((teamInfo, index) => (
                        <TeamItem
                        key={teamInfo.id ?? index}
                        ref={el => (itemRefs.current[teamInfo.id ?? index] = el)}
                        name={teamInfo.name}
                        order={index + 1} 
                        onEdit={() => setEditTeam(teamInfo)}
                        onDelete={() =>
                            setTeamInfos(prev => prev.filter((_, idx) => idx !== index))
                        }
                        />
                    ))}
                    </div>
              </CardBody>
            </Card>
          </Col>

          {/* New Team Form */}
          <Col xs={4} className="h-100">
            <NewTeamForm
              setCurrentTeams={setTeamInfos}
              currentTeams={teamInfos}
              teamGenerateCountRef={generatedTeamCountRef}
            />
          </Col>
        </Row>
      </Container>
    </>
  );
};

interface TeamItemProps {
  name: string;
  order: number;
  onEdit: () => void;
  onDelete: () => void;
}


const TeamItem = React.forwardRef<HTMLDivElement, TeamItemProps>(
  ({ name, order, onEdit, onDelete }, ref) => {
    return (
      <Card
        ref={ref}
        className={`my-3 ${style['draggable-item']}`}
        style={{ borderRadius: '12px' }}
      >
        <CardHeader
          className="d-flex justify-content-between align-items-center"
          style={{
            backgroundColor: '#F9F9F9',
            borderBottom: 'initial',
            borderRadius: '12px',
          }}
        >
          <h4 className="m-2">{order}. {name}</h4>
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
    );
  }
);