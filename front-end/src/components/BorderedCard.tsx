import type { ReactNode } from "react";
import style from './Card.module.css'
type BorderedCardProps = {
    children? : ReactNode,
    className? : string,
    start? : [0,0],
    end? : [0,0]
}
export const BorderedCard = ({className, children} : BorderedCardProps) => {
    return (
        <>
            <div className={`${style.bordered_card} ${className}`}>
                {children}
            </div>
        </>
    );
}