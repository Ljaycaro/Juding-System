import { Edit, People, Trash } from 'iconsax-reactjs';
import { BackButton } from '../../../components/BackButton';
import { Header } from '../../../components/Header';
import style from './TeamManagement.module.css'
import { Card, CardBody, CardHeader, Col, Container, Row } from 'react-bootstrap';
import { NewTeamForm } from './NewTeamForm';
import { useEffect, useRef, useState } from 'react';
import type {TeamInfo} from './NewTeamForm.tsx';



export const TeamManagement = () => {
    const generateTeamCountRef = Ref<number>(0);
    const [teamInfos, setTeamInfo] = useState<TeamInfo[]>([]);

    return(
        <>
        <Header>
            <BackButton/>
        </Header>

         <div className="d-flex w-100 flex-column align-items-center">
                <div className="w-100 d-flex justify-content-center">
                    <h1 className='my-5 bold'>Team Management</h1>
                </div>
         </div>
        </>
    )
}