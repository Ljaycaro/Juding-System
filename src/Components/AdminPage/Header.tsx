import React from "react";
import styles from "./AdminPage.module.css";

import JPGGroupLogo from "../../assets/Group.png";
import logoutIcon from "../../assets/iconsax-logout-02.png";

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      {/* Left side: Logo + Text */}
      <div className={styles.headerLeft}>
        <img src={JPGGroupLogo} alt="JPG Logo" className={styles.logo} />
      </div>

      {/* Right side: Logout */}
      <button className={styles.logoutBtn}>
        <img src={logoutIcon} alt="Logout" className={styles.logoutIcon} />
        Logout
      </button>
    </header>
  );
};

export default Header;
