import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState, type RefObject } from "react";
import { ArrowDown2, ArrowUp2 } from "iconsax-reactjs";
import styles from "./Select.module.css";


export interface MultiCheckBoxOption {
  value: string;
  label: string;
  checked? : boolean,
  disabled? : boolean
};

export type MultiCheckBoxSelectRef = {
    clear : Function
    values : MultiCheckBoxOption[]
}

type MultiCheckboxSelectProp = {
  options?: MultiCheckBoxOption[];
  onChange: (values: MultiCheckBoxOption[]) => void;
  iconSize?: number;
  iconColor?: string;
  className? : string
  ref? : RefObject<MultiCheckBoxSelectRef | undefined>
  forceClose? : boolean;
};

export const MultiCheckboxSelect = ({ options, onChange, iconSize = 24, iconColor = "#212427", className, ref} : MultiCheckboxSelectProp) => {
    const [isOpen, setOpen] = useState(false);
    const [selected, setSelected] = useState<MultiCheckBoxOption[]>([]);
    const selectBox = useRef<HTMLDivElement>(null);
    const dropdownBox = useRef<HTMLDivElement>(null);
    const [valueChanges, setValueChanges] = useState(0);

    const _evaluateFocusState = (event : MouseEvent) => {

        const contains = (boundingRect : DOMRect | undefined, x : number, y : number) => {
            if(!boundingRect) return false;

            const horizontal = x >= boundingRect.left && x <= boundingRect.right;
            const vertical   = y >= boundingRect.top && y <= boundingRect.bottom;

            return horizontal && vertical;
        } 
        
        const insideSelectBox = contains(selectBox.current?.getBoundingClientRect(), event.clientX, event.clientY);
        const insideDropdownBox = contains(dropdownBox.current?.getBoundingClientRect(), event.clientX, event.clientY);

        if(!(insideSelectBox || insideDropdownBox)) setOpen(false);
        
        
    }

    useEffect(() => {

        window.addEventListener('mousedown', _evaluateFocusState);
        onChange(selected);

        return ( () => {
            window.removeEventListener("mousedown", _evaluateFocusState);
        });

        

    }, [valueChanges]);


    useImperativeHandle(ref, () => ({
        clear: ()=> {
            console.log("CLEARRR")
            setSelected([]);
            setValueChanges(prev=>prev-1)
            const dropdown = document.querySelectorAll(`.${styles['multi-checkbox-drop-down']}`)[0];

            //uncheck all
            dropdown.childNodes.forEach( (child) => {
                child.childNodes.forEach( (input) => {
                    if(input instanceof HTMLInputElement && input.type == 'checkbox'){
                        input.checked = false;
                    }
                })
            });
        },
        values: selected
    }))

    const _processSelected = (value : boolean, option : MultiCheckBoxOption) => {
        if(!!option.disabled) return;

        if(value){
            //add if it doesnt exist in the selected options
            if(!selected.find((select)=>select == option)) setSelected(prev=>[...prev, option]);

        }else{
            //remove from options
            if(!!selected.find((select)=>select == option)) setSelected(selected.filter((_option)=>_option!=option));
        }

        setValueChanges(prev=>prev+1);
        
    }

    useEffect( ()=>{
        //select already checked options
        
       setSelected(options?.filter((option)=>option.checked) ?? [])
       console.info(selected);
    }, [options]);

    //console.error(options);
    return (
      <div className={styles.multiCheckboxSelect + " w-100 " + className}>
        <div className={styles['multi-checkbox-select'] + " " + "d-flex justify-content-between align-items-center ps-3"} onClick={(e)=>{setOpen(!isOpen);}} ref={selectBox}>
            <div className={styles['multi-checkbox-values'] + " d-flex w-50"}>
                <p className="m-0 text-truncate">
                    {
                        (selected?.length <= 0) ? 'Check items...' : selected!.flatMap( (item) => item.label).join(", ")
                    }
                </p>
            </div>

            <div className={styles['arrow'] + " d-flex h-100 justify-content-end align-items-center pe-3"}>
                <div className={`${styles['count']} d-flex justify-content-center align-items-center me-2`}>
                    <h6 className="m-1">{selected.length}</h6>
                </div>
                {isOpen ? <ArrowUp2/> : <ArrowDown2 />}
            </div>
        </div>


        <div style={{width: `${selectBox.current?.getBoundingClientRect().width}px`}} className={styles["multi-checkbox-drop-down"] + ' ' + (isOpen ? styles["multi-checkbox-drop-down-open"] + ' p-3' : '') + ' my-2'} ref={dropdownBox}>
            
            {
                
                options?.map( (option) => {
                    return (
                        <>
                            <div className={styles['multi-checkbox-drop-down-item'] + ' d-flex flex-row my-2 align-items-center' } onClick={(event)=>{_processSelected(!(selected.find((select)=>select==option)), option)}}>
                                <input type="checkbox" name="" id="" className={`me-3 ${styles.checkbox}`} onChange={(event)=>{_processSelected(event.target.value == 'true' ? true : false, option)}} checked={!!selected.find((select)=>select==option)} disabled={!!option.disabled}/>
                                <p className="m-0 text-truncate">{option.label}</p>
                            </div>
                        </>
                    )
                })
            }
        </div>

        {/* <select
          ref={ref}
          className={styles.select}
          value={value}
          onChange={onChange}
        >

          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select> */}

        
      </div>
    );
}