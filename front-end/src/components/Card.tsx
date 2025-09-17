import type { ReactNode } from "react";
import style from './Card.module.css'
type CardProps = {
    children? : ReactNode,
    className? : string,
    start? : [0,0],
    end? : [0,0]
}
export const Card = ({className, children} : CardProps) => {
    return (
        <>
            <div className={`${style.card} ${className}`}>
                {children}
            </div>
        </>
    );
}