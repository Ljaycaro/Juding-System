import type { ReactElement } from "react";
import style from './LandingPage.module.css';
import logo from '../assets/logoJPG.svg'

export const LandingPage = () => {
    const navigate = useNavigate()
    return (
    <>
        <div className="d-flex align-items-center flex-column justify-content-center" style={{height : '100vh'}}>
            <div className={`${style.header} d-flex flex-column align-items-center my-4 h-25 justify-content-center`}>
                <img src={logo} width={'120px'}/>
                <h3 className="m-0 fw-bold">Digital Judging System</h3>
            </div>
            <div className="d-flex flex-column h-75 align-items-center">
              <LandingCard cardTitle={"Admin Interface"} description={"Welcome, Student Supreme Government"} buttonLabel={"Go to Login"} onClick={()=>{navigate('admin/login')}} icon={<Shield size="32" color="#000000"/>} />
              <LandingCard cardTitle={"Judge Interface"} description={"Welcome, Distinguished Judges"} buttonLabel={"Go to Portal"} onClick={()=>{navigate('judge/login')}} icon={<Shield size="32" color="#000000"/>} />
              <LandingCard cardTitle={"Tabulator Interface"} description={"Welcome, Commission on Audit"} buttonLabel={"Go to Login"} onClick={()=>{navigate('tabulator/login')}} icon={<Shield size="32" color="#000000"/>} />
              <p className="m-0 text-muted my-5">Developed by Junior Programmers Group</p>
            </div>
        </div>
    </>
    );
}

import { Shield } from "iconsax-reactjs";
import { useNavigate } from "react-router-dom";
import { RedButton } from "../components/RedButton";

type LandingCardProp = {
  cardTitle: string;
  description: string;
  buttonLabel: string;
  onClick: () => void;
  icon: ReactElement;
};

export const LandingCard: React.FC<LandingCardProp> = ({
  cardTitle,
  description,
  buttonLabel,
  onClick,
  icon,
}) => {
  return (
    <div className={`d-flex flex-row p-4 mx-4 my-2 align-items-center`} style={{width : '600px', maxWidth : '600px', borderRadius : '8px', boxShadow : '2px 2px 12px rgba(0, 0, 0, 0.15)'}}>
      <div className="d-flex flex-column w-75">
        {/* Title */}
        <h2 className={'m-0'}>{cardTitle}</h2>

        {/* Description */}
        <p className={'m-0 text-muted'}>{description}</p>

      </div>
      {/* Button */}
      <RedButton onClick={onClick} className={`text-nowrap w-25`} style={{minHeight : '36px', maxHeight : '36px'}}>
        {buttonLabel}
      </RedButton>
      
    </div>
  );
};

