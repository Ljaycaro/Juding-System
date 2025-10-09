import { Edit, People, Trash } from "iconsax-reactjs";
import { BackButton } from "../../../components/BackButton";
import { Header } from "../../../components/Header";
import style from "./JudgeManagement.module.css";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Row,
} from "react-bootstrap";
import { NewJudgeForm } from "./NewJudgeForm";
import { useCallback, useEffect, useRef, useState } from "react";
import { EditJudgeForm } from "./EditJudgeForm";
import { JudgeServiceProvider } from "../../../api/JudgeServiceProvider";
import type { JudgeInfo } from '../../../models/JudgeModels';



export const JudgeManagement = () => {
  const generatedJudgeCountRef = useRef<number>(0);
  const [judgeInfos, setJudgeInfos] = useState<JudgeInfo[]>([]);
  const [editJudge, setEditJudge] = useState<JudgeInfo | undefined>(undefined);

  const fetchJudges = useCallback(async () => {
    try {
      const response = await JudgeServiceProvider.getJudges();
      const judgesRaw = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
        ? response.data
        : [];

      const normalized: JudgeInfo[] = judgesRaw.map((j: any) => ({
        id: j.id,
        name: j.name,
        eventIds: Array.isArray(j.event_ids)
          ? j.event_ids.map((e: any) => String(e))
          : [],
        judgeCode: j.judge_code,
      }));

      setJudgeInfos(normalized);
      generatedJudgeCountRef.current = normalized.length;
    } catch (e) {
      console.error("Error fetching judges", e);
      setJudgeInfos([]);
    }
  }, []);

  useEffect(() => {
    fetchJudges();
  }, [fetchJudges]);

  const handleDelete = async (id: number) => {
    try {
      await JudgeServiceProvider.deleteJudge(id);

      setJudgeInfos((prev) => prev.filter((j) => j.id !== id));

      console.log(`Judge ${id} deleted successfully`);
    } catch (e: any) {
      console.error("Error deleting judge", e.response?.data || e);
    }
  };

  return (
    <>
      <Header>
        <BackButton />
      </Header>

      <div className="d-flex w-100 flex-column align-items-center">
        <div className="w-100 d-flex justify-content-center">
          <h1 className="my-5 bold">Judge Management</h1>
        </div>
        <Container>
          <Row>
            <Col xs={8} className="h-100">
              <Card>
                <CardBody className="px-4 py-0">
                  <div className="d-flex flex-row w-100">
                    <People size="32" color="#000" className="me-3 my-4" />
                    <h4 className="my-4">
                      Registered Judges ({judgeInfos.length})
                    </h4>
                  </div>
                  <div className={style["judge-list"]}>
                    {judgeInfos.map((j) => (
                      <JudgeItem
                        key={j.id}
                        name={j.name}
                        events={j.eventIds}
                        judgeCode={j.judgeCode} 
                        onEdit={() => setEditJudge(j)}
                        onDelete={() => handleDelete(j.id)}
                      />
                    ))}
                  </div>
                </CardBody>
              </Card>
            </Col>
            <Col xs={4} className="h-100">
              {editJudge ? (
                <EditJudgeForm
                  editJudge={editJudge}
                  setEditJudge={setEditJudge}
                  currentJudges={judgeInfos}
                  setCurrentJudges={setJudgeInfos}
                  onUpdated={() => fetchJudges()}
                />
              ) : (
                <NewJudgeForm
                  setCurrentJudges={setJudgeInfos}
                  currentJudges={judgeInfos}
                  judgeGenerateCountRef={generatedJudgeCountRef}
                  onAdded={() => fetchJudges()}
                />
              )}
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

interface JudgeItemProp {
  name: string;
  events: string[];
  judgeCode?: string; 
  onEdit: Function;
  onDelete: Function;
}

const JudgeItem = (judgeDetail : JudgeItemProp) => {
    return (
        <>
            <Card className='my-3' style={{borderRadius : '12px'}}>
                <CardHeader className='d-flex justify-content-between align-items-center' style={{backgroundColor: '#F9F9F9', borderBottom: 'initial', borderRadius : '12px'}}>
                    <h4 className='m-2'>{judgeDetail.name}</h4>
                    {/* <p className='m-0'>
                        {judgeDetail.events.join(', ')}
                    </p> */}
                    <div>
                        <p className='m-0 mx-2'>Access Code: <b>512312</b></p>
                    </div>
                    <div className="d-flex flex-row">
                        <Card className='p-1 mx-1' onClick={()=>{judgeDetail.onEdit()}}>
                            <Edit size="16" color="#000"/>
                        </Card>
                        <Card className='p-1 mx-1' onClick={()=>{judgeDetail.onDelete()}}>
                            <Trash size="16" color="#A7080A"/>
                        </Card>
                    </div>
                </CardHeader>
            </Card>
        </>
    );
}

