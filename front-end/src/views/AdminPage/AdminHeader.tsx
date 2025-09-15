import React from "react";
import styles from "./AdminPage.module.css";
import { useNavigate } from "react-router-dom";
import JPGGroupLogo from "../../assets/Group.png";
import logoutIcon from "../../assets/iconsax-logout-02.png";
import { Header } from "../../components/Header";
import { useLogout } from "../../hooks/useLogout";

const AdminHeader: React.FC = () => {
  const navigate = useNavigate();
  const { _logout } = useLogout();
  //Logout logic must be inside useLogout hook

  // const handleLogout = () => {
  //   // Clear any authentication tokens or user data here
   
  //   navigate("/");
  // }
  return (
    <Header>
      <div className={styles.headerLeft}>
        <img src={JPGGroupLogo} alt="JPG Logo" className={styles.logo} />
      </div>

      {/* Right side: Logout */}
      <button className={styles.logoutBtn} onClick= {_logout}>
        <img src={logoutIcon} alt="Logout" className={styles.logoutIcon} />
        Logout
      </button>
    </Header>
    // <header>
    //   {/* Left side: Logo + Text */}
    //   <div className={styles.headerLeft}>
    //     <img src={JPGGroupLogo} alt="JPG Logo" className={styles.logo} />
    //   </div>

    //   {/* Right side: Logout */}
    //   <button className={styles.logoutBtn} onClick= {handleLogout}>
    //     <img src={logoutIcon} alt="Logout" className={styles.logoutIcon} />
    //     Logout
    //   </button>
    // </header>
  );
};

export default AdminHeader;
