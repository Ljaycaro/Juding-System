import React, { useEffect, useState } from "react";
import styles from "./AdminPage.module.css";
import { AdminCard } from "./AdminCard";
import AdminHeader from "./AdminHeader";
import ShieldCross_logo from "../../assets/iconsax-shield-cross.png";
import TimeManagement_logo from "../../assets/iconsax-people.png";
import JudgeManagement_logo from "../../assets/iconsax-enhance-user-ai.png";
import EventManagement_logo from "../../assets/Clip path group.png";
import { useNavigate } from "react-router-dom";

export const AdminPage = () => {
  const navigator = useNavigate();
  const [teamCount, setTeamCount] = useState(0);
  const [judgeCount, setJudgeCount] = useState(0);
  const [eventCount, setEventCount] = useState(0);
  const [violationCount, setViolationCount] = useState(0);

  useEffect(() => {
    async function fetchCounts() {
      try {
        const [teamRes, judgeRes, eventRes, violationRes] = await Promise.all([
          fetch("http://localhost:8000/api/teams/count"),   // replace with Derick's api
          fetch("http://localhost:8000/api/judges/count"),
          fetch("http://localhost:8000/api/events/count"),
          fetch("http://localhost:8000/api/violation/count"),
        ]);

        const teamData = await teamRes.json();
        const judgeData = await judgeRes.json();
        const eventData = await eventRes.json();
        const violationData = await violationRes.json();

        setTeamCount(teamData.count);
        setJudgeCount(judgeData.count);
        setEventCount(eventData.count);
        setViolationCount(violationData.count);
      } catch (err) {
        console.error("Failed to fetch counts", err);
      }
    }

    fetchCounts();
  }, []);

  return (
    <div>
      <AdminHeader />

      <div className={styles.adminPage}>
        <h1>Intramurals 2025</h1>
        <p className={styles.sub_title}>Welcome, Admin</p>

        <div className={styles.adminCards}>
          <AdminCard
            cardTitle="Team Management"
            count={teamCount}
            description="Active Teams"
            buttonLabel="Manage Teams"
            icon={TimeManagement_logo}
            onClick={() => navigator('/admin/team-management')}
          />

          <AdminCard
            cardTitle="Judge Management"
            count={judgeCount}
            description="Registered Judges"
            buttonLabel="Manage Judges"
            icon={JudgeManagement_logo}
            onClick={() => navigator('/admin/judge-management')}
          />

          <AdminCard
            cardTitle="Event Management"
            count={eventCount}
            description="Scheduled Events"
            buttonLabel="Manage Events"
            icon={EventManagement_logo}
            onClick={() => navigator('/admin/event-management')}
          />
          <AdminCard
           cardTitle="Violation Management" 
           count = {violationCount}
           description = "Total Violations"
           buttonLabel = "Manage Violations"
           icon = {ShieldCross_logo}
           onClick={() => navigator('/admin/violation-management')}
           />
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
 