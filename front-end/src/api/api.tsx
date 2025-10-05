export const Api = {
    serverURL  : 'http://127.0.0.1:8000',

    getUriFor : (endpoint : string) => {
        return Api.serverURL + endpoint;
    },

    setToken : (token : string) => {
        localStorage.setItem('token', token);
    },

    getToken : () : string => {
        return !!localStorage.getItem('token') ? localStorage.getItem('token') as string : '';
    },

    hasToken : () => {
        return !!Api.getToken();
    },

    defaultHeader : () =>  ({
        'Content-Type': "application/json",
        Accept: "application/json",
    }),

    authedHeader : () =>  ({
        'Content-Type': "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${Api.getToken()}`
    }),

    

}