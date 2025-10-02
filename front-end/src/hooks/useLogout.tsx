import { useNavigate } from "react-router-dom";
import axios from "axios";

export const useLogout = () => {
  const navigate = useNavigate();

  const _logout = async () => {
    try {
      await axios.post("http://localhost:8000/api/logout", {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      localStorage.removeItem("token");

      navigate("/admin/login");
    } catch (error) {
      console.error("Logout failed", error);

      localStorage.removeItem("token");
      navigate("/admin/login");
    }
  };

  return { _logout };
};
