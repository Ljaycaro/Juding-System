import { LoginScreen } from "./views/AdminPage/AdminLoginPage/LoginScreen";
import { AdminPage } from "./views/AdminPage/AdminPage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { TeamManagement } from "./views/AdminPage/TeamManagementPage/TeamManagement"
import { JudgeManagement } from "./views/AdminPage/JudgeManagementPage/JudgeManagement";
import { EventManagement } from "./views/AdminPage/EventManagementPage/EventManagementPage";

export const App = () => {
  return  (
    <Router>
      <Routes>
        <Route path="/" element={<LoginScreen />}/>
        <Route path="/admin">
          <Route path="" element={<AdminPage />} />
          <Route path="judge-management" element={<JudgeManagement/>} />
          <Route path ="team-management" element = {<TeamManagement/>} />
          <Route path ="event-management" element = {<EventManagement/>} />
        </Route>
      </Routes>
    </Router>
  );
};