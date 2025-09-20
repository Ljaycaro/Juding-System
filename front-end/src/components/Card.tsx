import type { ReactNode } from "react";
import style from './Card.module.css'
type CardProps = {
    children? : ReactNode,
    className? : string,
    start? : [0,0],
    end? : [0,0],
    columnCount? : number,
    rowCount? : number,
}

type CardSubTextProp = {
    children? : ReactNode,
    className? : string,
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

export const CardSubText = ({className, children} : CardSubTextProp) => {
    return <p className={`${className} m-0 ${style.card_subtext}`}>{children}</p>
}