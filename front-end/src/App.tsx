import { LoginScreen } from "./views/AdminPage/AdminLoginPage/LoginScreen";
import { AdminPage } from "./views/AdminPage/AdminPage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { TeamManagement } from "./views/AdminPage/TeamManagementPage/TeamManagement"
import { JudgeManagement } from "./views/AdminPage/JudgeManagementPage/JudgeManagement";
import { EventManagement } from "./views/AdminPage/EventManagementPage/EventManagementPage";
import { JudgePage } from "./views/JudgeInterface/JudgePage";
import { JudgeLoginScreen } from "./views/JudgeInterface/JudgeLoginPage/JudgeLoginScreen";
import { JudgeEventView } from "./views/JudgeInterface/JudgeEventView";
import { TabulatorLoginScreen } from "./views/TabulatorInterface/TabulatorLoginPage/TabulatorLoginScreen";
import { TabulatorDashboard } from "./views/TabulatorInterface/TabulatorDashboard";
export const App = () => {
  return  (
    <Router>
      <Routes>
        
        <Route path="/" element={"Hello"} />
        <Route path="/admin">
          <Route path="dashboard" element={<AdminPage />} />
          <Route path="login" element={<LoginScreen />}/>
          <Route path="judge-management" element={<JudgeManagement/>} />
          <Route path ="team-management" element = {<TeamManagement/>} />
          <Route path ="event-management" element = {<EventManagement/>} />
        </Route>

        <Route path="/judge">
          <Route path="login" element={<JudgeLoginScreen />} />
          <Route path="dashboard" element={<JudgePage/>} />
          <Route path="event/:event_id" element={<JudgeEventView/>} />
        </Route>

        <Route path ="/tabulator">
          <Route path = "login" element ={<TabulatorLoginScreen/>} />
          <Route path = "dashboard" element ={<TabulatorDashboard/>} />
        </Route>
        
        <Route path="*" element={<>Error: 404</>}/>
      </Routes>
    </Router>
  );
};