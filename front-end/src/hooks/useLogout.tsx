import { useNavigate } from "react-router-dom";

export const useLogout = () => {
    const navigator = useNavigate();
    
    const _logout = () => {
        //logout logic here...
    
        navigator('/');
    }

    return { _logout };
}