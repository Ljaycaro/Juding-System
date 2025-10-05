import { useNavigate } from "react-router-dom";
import axios from "axios";
import { UserServiceProvider } from "../api/UserServiceProvider";

export const useLogout = () => {
  const navigate = useNavigate();

  const _logout = async () => {
    UserServiceProvider.logoutUser()
  };

  return { _logout };
};
