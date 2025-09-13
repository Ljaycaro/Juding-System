import type { CSSProperties, ReactNode } from 'react';
import redBtnStyle from './RedButton.module.css'

interface RedButtonProps {
  className?: string
  children? : ReactNode
  onClick? : Function
  style? : CSSProperties
};

export const RedButton = ({className, style, children='', onClick = () => {}} : RedButtonProps) => {
 return (
    <button
      type="button"
      className={`${redBtnStyle["red-btn"]} ${className || ""}`}
      style={style}
      onClick={(e)=>onClick(e)}
    >
      {children}
    </button>
  );
};