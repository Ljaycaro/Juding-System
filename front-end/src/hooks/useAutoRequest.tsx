import { useEffect, useState } from "react";

export const useAutoRequest = (millis : number) => {
    const [reload, setReload] = useState(0);

    useEffect( () => {
        const id = setInterval(()=>{setReload(prev=>prev+1)}, millis);

        return (()=>{
            clearInterval(id);
        })
    }, []);

    return {reload};
}