
import styles from "./JudgeLogin.module.css";

type LoginProps = {
  className?: string;
};

export const Login: React.FC<LoginProps> = ({ className }) => {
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

