import { Card, CardBody } from "react-bootstrap";
import style from './TeamManagement.module.css';
import { useRef, useState, type RefObject } from "react";
import { Add, CloseCircle } from "iconsax-reactjs";
import { RedButton } from "../../../components/RedButton";
import type { TeamInfo } from './NewTeamForm.tsx';


interface EditTeamFormProp{
    editTeam : Info
     currentJudges : JudgeInfo[],
    setCurrentJudges : Function,
    setEditJudge : Function 
}