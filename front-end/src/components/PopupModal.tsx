import style from './PopupModal.module.css'

export interface PopupModalProp{
    title : string,
    description : string
    onConfirm : Function,
    onCancel : Function,

}

export const ConfirmPopupModal = ({title, description, onCancel, onConfirm} : PopupModalProp) => {
    return (
        <>
            <div className={`${style.dark_cover} d-flex justify-content-center align-items-center`}>
                <div className={style.modal_card}>
                    <div className={style.modal_card_title_container}>
                        <h5 className='m-0'>{title}</h5>
                    </div>
                    <div className={style.modal_card_description_container}>
                        <p className='m-0'>{description}</p>
                    </div>
                    <div className={`d-flex justify-content-end w-100 ${style.modal_card_buttons_container}`}>
                        <button onClick={()=>{onCancel()}} className={`${style.modal_card_button} ${style.modal_card_button_cancel}` }>Cancel</button>
                        <button onClick={()=>{onConfirm()}} className={`${style.modal_card_button}  ${style.modal_card_button_confirm}` }>Yes, I'm sure</button>
                    </div>
                </div>
            </div>
        </>
    );
}

export const WarningPopupModal = ({title, description, onCancel, onConfirm} : PopupModalProp) => {
    return (
        <>
            <div>
                <div>
                    <div>
                        <h6>{title}</h6>
                    </div>
                    <div>
                        <p>{description}</p>
                    </div>
                    <div >
                        <button onClick={()=>{onCancel()}}>Cancel</button>
                        <button onClick={()=>{onConfirm()}}>Confirm</button>
                    </div>
                </div>
            </div>
        </>
    );
}