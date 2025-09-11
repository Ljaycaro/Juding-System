import React from "react";
import styles from "./AdminPage.module.css";
import AdminCard from "./AdminCard";
import Header from "./Header";

import TimeManagement_logo from "../../assets/iconsax-people.png";
import JudgeManagement_logo from "../../assets/iconsax-enhance-user-ai.png";
import EventManagement_logo from "../../assets/Clip path group.png";

const AdminPage: React.FC = () => {
  return (
    <div>
      {/* Header at the top */}
      <Header />

      {/* Main content */}
      <div className={styles.adminPage}>
        <h1>Intramurals 2025</h1>
        <p className={styles.sub_title}>Welcome, Admin</p>

        <div className={styles.adminCards}>
          <AdminCard
            cardTitle="Team Management"
            count={4}
            description="Active Teams"
            buttonLabel="Manage Teams"
            icon={TimeManagement_logo}
            onClick={() => console.log("Go to Teams")}
          />

          <AdminCard
            cardTitle="Judge Management"
            count={4}
            description="Registered Judges"
            buttonLabel="Manage Judges"
            icon={JudgeManagement_logo}
            onClick={() => console.log("Go to Judges")}
          />

          <AdminCard
            cardTitle="Event Management"
            count={13}
            description="Scheduled Events"
            buttonLabel="Manage Events"
            icon={EventManagement_logo}
            onClick={() => console.log("Go to Events")}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminPage;