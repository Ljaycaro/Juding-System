
import styles from "./Login.module.css";

type AdminLoginProps = {
  className?: string;
};

export const AdminLogin: React.FC<AdminLoginProps> = ({ className }) => {
 return (
    <button
      type="button"
      className={`${styles["btn-login"]} ${className || ""}`}
      style={{
        
        
      }}
    >
      Login
    </button>
  );
};

