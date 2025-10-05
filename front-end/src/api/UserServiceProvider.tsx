import axios from "axios";
import { AdminServiceProvider } from "./AdminServiceProvider";
import { Api } from "./api";

export interface User{
    username : string
}
export const UserServiceProvider = {
    setUser : ({username} : User) => {
        localStorage.setItem('user', JSON.stringify(
            {'username' : username}
        ))
    },

    loginUser : async (username : string, password : string) => {
        const loginStatus = await axios.post("http://127.0.0.1:8000/api/login", {username : username, password : password}, {headers : Api.defaultHeader});

        if(loginStatus.status == 200){
            //save token to local storage
            Api.setToken(loginStatus.data.token);
            UserServiceProvider.setUser(loginStatus.data.user);
            return true;
        }

        return false;
    },

    logoutUser : async () => {
        //handle logout logic here, derick
    }
}