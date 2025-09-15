import { LoginScreen } from "./views/LoginPage/LoginScreen";
import { AdminPage } from "./views/AdminPage/AdminPage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { TeamManagement } from "./views/AdminPage/TeamManagementPage/TeamManagement"
import { JudgeManagement } from "./views/AdminPage/JudgeManagementPage/JudgeManagement";
import { EventManagement } from "./views/AdminPage/EventManagementPage/EventManagementPage";

export const App = () => {
  return  (
    <Router>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/judge-management" element={<JudgeManagement/>} />
        <Route path = "/admin/team-management" element = {<TeamManagement/>} />
        <Route path = "/admin/event-management" element = {<EventManagement/>} />
      </Routes>
    </Router>
  );
};