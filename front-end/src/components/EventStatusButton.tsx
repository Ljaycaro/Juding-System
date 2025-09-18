import type { ReactNode } from "react";
import style from './EventStatusButton.module.css'
import { JudgeEventStatus } from "../models/JudgeModels";

type EventStatusButtonProp = {
    children : ReactNode,
    className : string,
    eventStatus : string
}

export const EventStatusButton = ({children, className, eventStatus} : EventStatusButtonProp) => {
    return (
        <>
            <button  disabled={eventStatus == JudgeEventStatus.UPCOMING} className={`${style[`event-card-status-${eventStatus == 'ongoing' ? 'ongoing' : 'view'}`]} ${className}`}>{children}</button> 
        </>
    );
}