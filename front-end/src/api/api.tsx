export const Api = {
    // serverURL  : window.location.origin,
    serverURL : 'http://localhost:8000',

    getUriFor : (endpoint : string) => {
        return Api.serverURL + endpoint;
    },

    setToken : (token : string) => {
        sessionStorage.setItem('token', token);
    },

    getToken : () : string => {
        return !!sessionStorage.getItem('token') ? sessionStorage.getItem('token') as string : '';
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