import type { ReactNode } from "react";
import style from './Card.module.css'
type CardProps = {
    children : ReactNode,
    start : [0,0],
    end : [0,0]
}
export const Card = ({children} : CardProps) => {
    return (
        <>
            <div className={style.card}>
                {children}
            </div>
        </>
    );
}