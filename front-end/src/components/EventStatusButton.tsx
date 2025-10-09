import type { ReactNode } from "react";
import style from './EventStatusButton.module.css'
import { JudgeEventStatus } from "../models/JudgeModels";

type EventStatusButtonProp = {
    children : ReactNode,
    className : string,
    submitted : boolean,
    onClick? : Function
}

export const EventStatusButton = ({children, className, submitted: submitted, onClick = () => {}} : EventStatusButtonProp) => {
    return (
        <>
            <button  onClick={()=>{onClick()}} className={`${style[`event-card-status-${submitted ? 'view' : 'ongoing'}`]} ${className}`}>{children}</button> 
        </>
    );
}