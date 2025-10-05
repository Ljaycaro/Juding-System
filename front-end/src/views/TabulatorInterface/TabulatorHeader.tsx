
import styles from "./TabulatorDashboard.module.css";
import JPGGroupLogo from "../../assets/Group.png";
import logoutIcon from "../../assets/iconsax-logout-02.png";
import { useLogout } from "../../hooks/useLogout";
import { Header } from "../../components/Header";



export const TabulatorHeader = () => {

    const { _logout } = useLogout();

    return (
        <>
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
        </>
    );
}