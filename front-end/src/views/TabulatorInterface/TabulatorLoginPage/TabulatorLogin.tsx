
import styles from "./TabulatorLogin.module.css";

type LoginProps = {
  className?: string;
};

export const TabulatorLogin: React.FC<LoginProps> = ({ className }) => {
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

