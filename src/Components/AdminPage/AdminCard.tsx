import React from "react";
import styles from "./AdminPage.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
type AdminProp = {
  cardTitle: string;
  count: number;
  description: string;
  buttonLabel: string;
  onClick: () => void;
  icon: string;
};

export const AdminCard: React.FC<AdminProp> = ({
  cardTitle,
  count,
  description,
  buttonLabel,
  onClick,
  icon,
}) => {
  return (
    <div className={`${styles.adminCard}`}>
      {/* Icon */}
      <img src={icon} alt={`${cardTitle} icon`} className={styles.icon} />

      {/* Title */}
      <h2 className={styles.cardTitle}>{cardTitle}</h2>

      {/* Count */}
      <p className={styles.count}>{count}</p>

      {/* Description */}
      <p className={styles.description}>{description}</p>

      {/* Button */}
      <button onClick={onClick} className={`${styles.button} text-nowrap `}>
        {buttonLabel}
      </button>
    </div>
  );
};

