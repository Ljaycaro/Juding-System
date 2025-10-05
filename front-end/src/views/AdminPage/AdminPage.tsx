import React, { useEffect, useState } from "react";
import styles from "./AdminPage.module.css";
import { AdminCard } from "./AdminCard";
import AdminHeader from "./AdminHeader";
import ShieldCross_logo from "../../assets/iconsax-shield-cross.png";
import TimeManagement_logo from "../../assets/iconsax-people.png";
import JudgeManagement_logo from "../../assets/iconsax-enhance-user-ai.png";
import EventManagement_logo from "../../assets/Clip path group.png";
import { useNavigate } from "react-router-dom";
import ProtectedRoute from "../../components/ProtectedRoute"; 
import { AdminServiceProvider } from "../../api/AdminServiceProvider";
import { UserServiceProvider, type User } from "../../api/UserServiceProvider";

interface Counts {
  count : number
}

export const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [teamCount, setTeamCount] = useState(-1);
  const [judgeCount, setJudgeCount] = useState(-1);
  const [eventCount, setEventCount] = useState(-1);
  const [violationCount, setViolationCount] = useState(-1);
  const [username, setUsername] = useState('');

  // 🔹 Fetch counts
  useEffect(() => {
    async function fetchCounts() {
      setTeamCount((await AdminServiceProvider.countTeams())!.count);
      setJudgeCount((await AdminServiceProvider.countJudges())!.count);
      setEventCount((await AdminServiceProvider.countEvents())!.count);
      setViolationCount((await AdminServiceProvider.countViolations())!.count);
    }

      

    const fetchUser = () => {
      setUsername((UserServiceProvider.getUser() as User).username);
    }

    fetchCounts();
    fetchUser()
  }, []);

  return (
    <ProtectedRoute role="admin">
      <div>
        <AdminHeader />

        <div className={styles.adminPage}>
          <h1>Intramurals 2025</h1>
          <p className={styles.sub_title}>Welcome, {username}</p>

          <div className={styles.adminCards}>
            <AdminCard
              cardTitle="Team Management"
              count={teamCount}
              description="Active Teams"
              buttonLabel="Manage Teams"
              icon={TimeManagement_logo}
              onClick={() => navigate("/admin/team-management")}
            />

            <AdminCard
              cardTitle="Judge Management"
              count={judgeCount}
              description="Registered Judges"
              buttonLabel="Manage Judges"
              icon={JudgeManagement_logo}
              onClick={() => navigate("/admin/judge-management")}
            />

            <AdminCard
              cardTitle="Event Management"
              count={eventCount}
              description="Scheduled Events"
              buttonLabel="Manage Events"
              icon={EventManagement_logo}
              onClick={() => navigate("/admin/event-management")}
            />

            <AdminCard
              cardTitle="Violation Management"
              count={violationCount}
              description="Total Violations"
              buttonLabel="Manage Violations"
              icon={ShieldCross_logo}
              onClick={() => navigate("/admin/violation-management")}
            />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default AdminPage;
