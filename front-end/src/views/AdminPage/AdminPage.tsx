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

export const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [teamCount, setTeamCount] = useState(0);
  const [judgeCount, setJudgeCount] = useState(0);
  const [eventCount, setEventCount] = useState(0);
  const [violationCount, setViolationCount] = useState(0);

  // 🔹 Admin check (auth) separated
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/"); // no token → redirect
      return;
    }

    async function verifyAdmin() {
      try {
        const res = await fetch("http://localhost:8000/api/admin", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (res.status === 401) {
          localStorage.removeItem("token");
          navigate("/");
        }
      } catch (err) {
        console.error("Admin verification failed:", err);
        navigate("/");
      }
    }

    verifyAdmin();
  }, [navigate]);

  // 🔹 Fetch counts
  useEffect(() => {
    async function fetchCounts() {
      try {
        const token = localStorage.getItem("token") ?? "";
        
        // Use headers only if needed; fallback to public if backend allows
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        const [teamRes, judgeRes, eventRes, violationRes] = await Promise.all([
          fetch("http://localhost:8000/api/teams/count", { headers }),
          fetch("http://localhost:8000/api/judges/count", { headers }),
          fetch("http://localhost:8000/api/events/count", { headers }),
          fetch("http://localhost:8000/api/violation/count", { headers }),
        ]);

        // Parse JSON safely
        const parseJSON = async (res: Response) => {
          try {
            return await res.json();
          } catch {
            return { count: 0 };
          }
        };

        const teamData = await parseJSON(teamRes);
        const judgeData = await parseJSON(judgeRes);
        const eventData = await parseJSON(eventRes);
        const violationData = await parseJSON(violationRes);

        setTeamCount(teamData.count ?? 0);
        setJudgeCount(judgeData.count ?? 0);
        setEventCount(eventData.count ?? 0);
        setViolationCount(violationData.count ?? 0);
      } catch (err) {
        console.error("Failed to fetch counts", err);
        setTeamCount(0);
        setJudgeCount(0);
        setEventCount(0);
        setViolationCount(0);
      }
    }

    fetchCounts();
  }, []);

  return (
    <ProtectedRoute>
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
