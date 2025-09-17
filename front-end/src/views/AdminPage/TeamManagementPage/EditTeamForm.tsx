import { Card, CardBody } from "react-bootstrap";
import style from './TeamManagement.module.css';
import { useRef, useState, useEffect } from "react";
import { Edit, CloseCircle } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";

export interface TeamInfo {
    name: string;
    id: number;
}

interface EditTeamProp {
    team: TeamInfo;
    currentTeams: TeamInfo[];
    setCurrentTeams: React.Dispatch<React.SetStateAction<TeamInfo[]>>;
    onFinishEdit: () => void; // ✅ tells parent when editing ends (save or cancel)
}

export const EditTeamForm = ({ team, currentTeams, setCurrentTeams, onFinishEdit }: EditTeamProp) => {
    const [isModalOpen, setModalOpen] = useState(true); // always open when editing
    const teamNameRef = useRef<HTMLInputElement>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        if (isModalOpen && teamNameRef.current) {
            teamNameRef.current.value = team.name;
        }
    }, [isModalOpen, team.name]);

    const handleEditTeam = () => {
        const newTeamName = teamNameRef.current?.value ?? "";

        if (!newTeamName.trim()) {
            setErrorMessage("Please enter a team name.");
            return;
        }
        setErrorMessage(null);

        const updatedTeams = currentTeams.map((t) =>
            t.id === team.id ? { ...t, name: newTeamName } : t
        );
        setCurrentTeams(updatedTeams);

        // ✅ Go back to Add New Team form
        onFinishEdit();
    };

    const handleCancelEdit = (e: React.MouseEvent) => {
        e.stopPropagation();
        setModalOpen(false);
        onFinishEdit(); // ✅ cancel -> switch back to Add New Team
    };

    return (
        <Card style={{ userSelect: "none" }}>
            <CardBody className="px-4 py-0">
                <div className="d-flex w-100 h-100 align-items-center justify-content-between">
                    <div className="d-flex flex-row align-items-center">
                        <Edit style={{cursor: "pointer"}} size="24" color="#000" className="me-2" />
                        <h4 className="m-0 my-4">Edit Team</h4>
                    </div>
                    {isModalOpen && (
                        <button
                            onClick={handleCancelEdit}
                            style={{ backgroundColor: "transparent", border: "none" }}
                        >
                            <CloseCircle size="16" color="#000" />
                        </button>
                    )}
                </div>

                {isModalOpen && (
                    <>
                        <div className={`mt-3 ${style['new-team-form']} ${style['new-team-form-open']}`}>
                            <div className="mb-3">
                                <p className="my-2" style={{ fontSize: "1.15rem" }}>Team Name</p>
                                <input
                                    ref={teamNameRef}
                                    type="text"
                                    defaultValue={team.name}
                                    placeholder="Enter Team Name"
                                    className={style['team-name-input']}
                                />
                            </div>
                        </div>

                        {errorMessage && (
                            <div className="alert alert-danger mb-3" role="alert">
                                {errorMessage}
                            </div>
                        )}

                        <RedButton 
                            className="mb-4" 
                            style={{ transition: 'background-color 0.3s ease', height: "38px" }} 
                            onClick={handleEditTeam}
                        >
                            Save Changes
                        </RedButton>
                    </>
                )}
            </CardBody>
        </Card>
    );
};
