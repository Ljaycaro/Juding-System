import { Card, CardBody } from "react-bootstrap";
import style from './TeamManagement.module.css'
import { useRef, useState, type RefObject } from "react";
import { Add, CloseCircle } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";


export interface TeamInfo{
     name: string;
    id: number;
}

interface NewTeamProp{
    currentTeam: TeamInfo[],
    setCurrentTeam: Function,
    teamGenerateCountRef: RefObject<number>
}

export const NewTeamForm = ({ currentTeams = [], setCurrentTeams, teamGenerateCountRef}: NewTeamProp) => {
    const [isModalopen, setModalOpen] = usetate(false);
    const teamNameRef = useRef<HTMLInputElement>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const addNewTeam = () => {
        const teamName = teamNameRef.current?.value;
        const teamID = teamGenerateCountRef.current;

        if (teamName?.trim() = ""){
            setErrorMessage("Please enter a team name.");
            return
        }
        setErrorMessage(null);

        setCurrentTeam = ((prev: TeamInfo[]) => [...prev, {name: teamName, id: teamID }]);
        
        teamNameRef.current!.value = '';
        teamGenerateCountRef.current++
    }

    return(
        <>
            <Card style={{userSelect: 'none'}} onClick={()=>{if(!isModalOpen) setModalOpen(true)}}>
                <CardBody className = " px - 4  py-0">
                    <div className="d-flex w-100 h-100 align-items-center justify-content-between ">
                        <div className="d-flex flex-row align-items-center" >
                            <Add size="24" color="#000" className="me-2"/>
                            <h4 className='m-0 my-4'>Add New Team</h4>
                        </div>
                        {isModalOpen ? <button onClick={ ()=>{setModalOpen(false)} } 
                                        style={{backgroundColor: 'transparent', border: 'none'}}>
                                        <CloseCircle size="16" color="#000" />
                                        </button> : ''}
                    </div>
                    <div className ={`mt-3 ${style.new-team-form} ${isModalOpen ? style.new-team-form-open: ''}`}>
                        <div className = "mb-3">
                            <p className="my-2" style={{fontSize : '1.15rem'}}>Team Name </p>
                            <input ref = {teamNameRef}  type="text" placeholder="Enter Team Name" className={style['team-name-input']}/> 
                        </div>
                    </div>
                    {errorMessage && (
                            <div className="alert alert-danger mb-3" role="alert">
                                {errorMessage}
                            </div>
                            )}

                    <RedButton className="mb-4" style={{height : '38px'}} onClick={addNewTeam}>Add Team</RedButton>
                </CardBody>
            </Card>
        </>
    )
            
}