import { LoginScreen } from "./views/LoginPage/LoginScreen";
import { AdminPage } from "./views/AdminPage/AdminPage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

export const App = () => {
  return  (
    <Router>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
};