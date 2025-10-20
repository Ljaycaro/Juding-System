import { AdminLoginScreen } from "./views/AdminPage/AdminLoginPage/AdminLoginScreen";
import { AdminPage } from "./views/AdminPage/AdminPage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { TeamManagement } from "./views/AdminPage/TeamManagementPage/TeamManagement";
import { JudgeManagement } from "./views/AdminPage/JudgeManagementPage/JudgeManagement";
import { EventManagement } from "./views/AdminPage/EventManagementPage/EventManagementPage";
import { JudgePage } from "./views/JudgeInterface/JudgePage";
import { JudgeLoginScreen } from "./views/JudgeInterface/JudgeLoginPage/JudgeLoginScreen";
import { JudgeEventView } from "./views/JudgeInterface/JudgeEventView";
import { TabulatorLoginScreen } from "./views/TabulatorInterface/TabulatorLoginPage/TabulatorLoginScreen";
import { TabulatorDashboard } from "./views/TabulatorInterface/TabulatorDashboard";
import { TabulatorEventPage } from "./views/TabulatorInterface/TabulatorEventPage";
import { ViolationManagement } from "./views/AdminPage/ViolationManagementPage/ViolationManagement";
import { LandingPage } from "./views/LandingPage";
import { RegistrationPage } from "./views/RegisterationPage";

export const App = () => {
  return (
    <Router>
      <Routes>
        {/* Home */}
        <Route path="/" element={<LandingPage/>} />
        <Route path="/register" element={<RegistrationPage/>} />

        {/* Admin routes */}
        <Route path="/admin/dashboard" element={<AdminPage />} />
        <Route path="/admin/login" element={<AdminLoginScreen />} />
        <Route path="/admin/judge-management" element={<JudgeManagement />} />
        <Route path="/admin/team-management" element={<TeamManagement />} />
        <Route path="/admin/event-management" element={<EventManagement />} />
        <Route path="/admin/violation-management" element={<ViolationManagement />} />

        {/* Judge routes */}
        <Route path="/judge/login" element={<JudgeLoginScreen />} />
        <Route path="/judge/dashboard" element={<JudgePage />} />
        <Route path="/judge/event/:event_id" element={<JudgeEventView />} />

        {/* Tabulator routes */}
        <Route path="/tabulator/login" element={<TabulatorLoginScreen />} />
        <Route path="/tabulator/dashboard" element={<TabulatorDashboard />} />
        <Route path="/tabulator/event/:id" element={<TabulatorEventPage />} />

        {/* Catch-all 404 */}
        <Route path="*" element={<>Error: 404</>} />
      </Routes>
    </Router>
  );
};
