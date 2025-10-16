import axios from "axios";
import { AdminServiceProvider } from "./AdminServiceProvider";
import { Api } from "./api";

export interface User{
    username : string
}
export const UserServiceProvider = {
    setUser : ({username} : User) => {
        sessionStorage.setItem('user', JSON.stringify(
            {'username' : username}
        ))
    },

    getUser : () => {
        if(!!sessionStorage.getItem('user')){
            return JSON.parse(sessionStorage.getItem('user')!) as User;
        }

        //logout
        UserServiceProvider.logoutUser();
    },

    loginUser : async (username : string, password : string) => { //admin
        const loginStatus = await axios.post(Api.getUriFor('/api/login'), {username : username, password : password}, {headers : Api.defaultHeader()});

        if(loginStatus.status == 200){
            //save token to local storage
            Api.setToken(loginStatus.data.token);
            UserServiceProvider.setUser(loginStatus.data.user);
            return true;
        }

        return false;
    },

    loginTabulator : async (username : string, password : string) => { //tabulator
        const loginStatus = await axios.post(Api.getUriFor('/api/tabulator/login'), {username : username, password : password}, {headers : Api.defaultHeader()});

        if(loginStatus.status == 200){
            //save token to session storage
            Api.setToken(loginStatus.data.token);
            UserServiceProvider.setUser(loginStatus.data.user);
            return true;
        }

        return false;
    },

    logoutUser : async () => {
        try {
            await axios.post("http://localhost:8000/api/logout", {}, {headers : Api.authedHeader()});
            sessionStorage.clear();
            localStorage.clear();   
        } catch (error) {
            
        }

        UserServiceProvider.redirectToLogin()
        UserServiceProvider.clearLocalStorage();
    },


    verifyRole : async (role : string) => {
        const response = await axios.post(Api.getUriFor('/api/verify-role'), {role : role}, {headers : Api.authedHeader()});

        //derickk, help
    },

    clearLocalStorage : () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    
    },
    redirectToLogin : () => {
        window.location.href = '/'
    },

    createUserAccount : async (userType : string, firstName : string, lastName : string, username : string, email : string, password : string) => {
        const response = await axios.post(Api.getUriFor('/api/register'), 
        {
            role : userType,
            first_name : firstName,
            last_name : lastName,
            username : username,
            email : email,
            password : password
        }, {headers : Api.defaultHeader()})

        if(response.status == 200){

            //save token to session storage
            Api.setToken(response.data.token);
            UserServiceProvider.setUser(response.data.user);
        }

        return response.data;
    }
}