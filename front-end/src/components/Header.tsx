import style from './Header.module.css'
import type { ReactNode } from 'react';

type HeaderProp = {
    children : ReactNode
}
export const Header = ({children} : HeaderProp) => {
    return (
        <>
            <header className={style.header}>
                    {children}
            </header>
        </>
    );
}