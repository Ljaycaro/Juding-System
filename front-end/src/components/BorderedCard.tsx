import type { ReactNode } from "react";
import style from './Card.module.css'
type BorderedCardProps = {
    children? : ReactNode,
    className? : string,
    start? : [0,0],
    end? : [0,0],
    darken? : boolean
}
export const BorderedCard = ({className, children, darken} : BorderedCardProps) => {
    return (
        <>
            <div className={`${style.bordered_card} ${className} ${darken ? style.bordered_card_darken : ''}`}>
                {children}
            </div>
        </>
    );
}