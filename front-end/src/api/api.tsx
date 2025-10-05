export const Api = {
    defaultHeader : {
        'Content-Type': "application/json",
        Accept: "application/json",
    },

    setToken : (token : string) => {
        localStorage.setItem('token', token);
    },

    getToken : () => {
        return localStorage.getItem('token');
    }
}