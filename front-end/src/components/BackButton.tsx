import { useNavigate } from 'react-router-dom';
import style from './BackButton.module.css'

export const BackButton = () => {
    const navigator = useNavigate();
    return (
        <>
            <button className={style['back-button']} onClick={()=>{navigator(-1)}}>Back</button>
        </>
    );
}