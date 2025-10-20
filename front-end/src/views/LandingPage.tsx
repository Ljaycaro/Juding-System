import type { ReactElement } from "react";
import { AdminCard } from "./AdminPage/AdminCard";

export const LandingPage = () => {
    const navigate = useNavigate()
    return (
    <>
        <div className="d-flex justify-content-center">
            <LandingCard cardTitle={"Admin Login"} description={""} buttonLabel={"Login"} onClick={()=>{navigate('admin/login')}} icon={<Shield size="32" color="#000000"/>} />
            <LandingCard cardTitle={"Judge Login"} description={""} buttonLabel={"Login"} onClick={()=>{navigate('judge/login')}} icon={<Shield size="32" color="#000000"/>} />
            <LandingCard cardTitle={"Tabulator Login"} description={""} buttonLabel={"Login"} onClick={()=>{navigate('tabulator/login')}} icon={<Shield size="32" color="#000000"/>} />
        </div>
    </>
    );
}

import styles from "./AdminPage/AdminPage.module.css";
import { Shield } from "iconsax-reactjs";
import { useNavigate } from "react-router-dom";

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
    <div className={`${styles.adminCard} mx-3`}>
      {/* Icon */}
      {icon}

      {/* Title */}
      <h2 className={styles.cardTitle}>{cardTitle}</h2>

      {/* Description */}
      <p className={styles.description}>{description}</p>

      {/* Button */}
      <button onClick={onClick} className={`${styles.button} text-nowrap `}>
        {buttonLabel}
      </button>
    </div>
  );
};

