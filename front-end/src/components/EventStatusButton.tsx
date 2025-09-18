import type { ReactNode } from "react";
import style from './EventStatusButton.module.css'

export const EventStatus = {
    UPCOMING : 'upcoming',
    ONGOING : 'ongoing',
    DONE : 'done'
}

type EventStatusButtonProp = {
    children : ReactNode,
    className : string,
    eventStatus : string
}

export const EventStatusButton = ({children, className, eventStatus} : EventStatusButtonProp) => {
    return (
        <>
            <button  disabled={eventStatus == EventStatus.UPCOMING} className={`${style[`event-card-status-${eventStatus == 'ongoing' ? 'ongoing' : 'view'}`]} ${className}`}>{children}</button> 
        </>
    );
}