import React, { forwardRef } from "react";
import { ArrowDown2 } from "iconsax-reactjs";
import styles from "./Select.module.css";

type Option = {
  value: string;
  label: string;
};

type SelectProps = {
  options: Option[];
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  iconSize?: number;
  iconColor?: string;
  className? : string
};

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, value, onChange, iconSize = 24, iconColor = "#212427", className }, ref) => {
    return (
      <div className={styles.wrapper + " " + className}>
        <select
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
        </select>
        <span className={styles.icon}>
          <ArrowDown2 size={iconSize} color={iconColor} />
        </span>
      </div>
    );
  }
);

export default Select;
