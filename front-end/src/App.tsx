import { LoginScreen } from "./views/LoginPage/LoginScreen";
import { AdminPage } from "./views/AdminPage/AdminPage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { JudgeManagement } from "./views/AdminPage/JudgeManagementPage/JudgeManagement";

export const App = () => {
  return  (
    <Router>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/judge-management" element={<JudgeManagement />} />
      </Routes>
    </Router>
  );
};