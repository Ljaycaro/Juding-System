export const Api = {
    // In production the React build is served by Laravel, so the API lives on the same origin.
    // For local development set VITE_API_URL (e.g. http://localhost:8000) in front-end/.env.local
    serverURL  : (import.meta.env.VITE_API_URL as string | undefined) || window.location.origin,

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