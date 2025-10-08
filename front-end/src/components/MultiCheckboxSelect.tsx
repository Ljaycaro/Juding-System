import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useState,
  useEffect,
} from "react";

/**
 * Types exported so existing imports keep working:
 * import { MultiCheckboxSelect, type MultiCheckBoxOption, type MultiCheckBoxSelectRef } from "...";
 */
export type MultiCheckBoxOption = {
  value: string;
  label: string;
  checked?: boolean;
};

export type MultiCheckBoxSelectRef = {
  clear: () => void;
  getSelected: () => MultiCheckBoxOption[];
};

interface MultiCheckboxSelectProps {
  options?: MultiCheckBoxOption[]; // base options
  value?: string[] | MultiCheckBoxOption[]; // controlled selection (ids or options)
  onChange?: (values: MultiCheckBoxOption[]) => void; // returns selected option objects
  className?: string;
  style?: React.CSSProperties;
}

export const MultiCheckboxSelect = forwardRef<
  MultiCheckBoxSelectRef,
  MultiCheckboxSelectProps
>(({ options = [], value, onChange, className, style }, ref) => {
  // Is the component controlled (parent provided value) or uncontrolled
  const isControlled = value !== undefined;

  // Internal state stores selected ids when uncontrolled
  const [internalSelectedIds, setInternalSelectedIds] = useState<string[]>(
    () =>
      // initialize from options.checked if any, otherwise empty
      options.filter((o) => o.checked).map((o) => o.value)
  );

  // If options prop changes and component is uncontrolled, keep any checked flags
  useEffect(() => {
    if (!isControlled) {
      const initialChecked = options.filter((o) => o.checked).map((o) => o.value);
      if (initialChecked.length > 0) setInternalSelectedIds(initialChecked);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);

  // Derived array of selected ids:
  const selectedIds: string[] = useMemo(() => {
    if (isControlled) {
      // If parent provided value:
      if (Array.isArray(value) && value.length > 0) {
        const first = value[0];
        // If they passed a string[] (IDs)
        if (typeof first === "string") {
          return value as string[];
        }
        // If they passed option objects
        return (value as MultiCheckBoxOption[]).map((v) => v.value);
      }
      return [];
    } else {
      return internalSelectedIds;
    }
  }, [value, internalSelectedIds, isControlled]);

  // Build display options with checked property computed from selectedIds
  const displayOptions = useMemo(
    () =>
      options.map((opt) => ({
        ...opt,
        checked: selectedIds.includes(opt.value),
      })),
    [options, selectedIds]
  );

  // Helper: emit change (selected ids -> option objects)
  function emitChangeFromIds(newIds: string[]) {
    const selectedOptions = options
      .filter((o) => newIds.includes(o.value))
      .map((o) => ({ ...o, checked: true }));
    if (onChange) onChange(selectedOptions);
  }

  // Toggle a single value (user clicked a checkbox)
  function toggleValue(valueToToggle: string) {
    const exists = selectedIds.includes(valueToToggle);
    const newSelected = exists
      ? selectedIds.filter((v) => v !== valueToToggle)
      : [...selectedIds, valueToToggle];

    if (isControlled) {
      // For controlled mode, just inform parent
      emitChangeFromIds(newSelected);
    } else {
      setInternalSelectedIds(newSelected);
      emitChangeFromIds(newSelected);
    }
  }

  // Expose clear/getSelected via ref
  useImperativeHandle(
    ref,
    () => ({
      clear: () => {
        if (isControlled) {
          if (onChange) onChange([]);
        } else {
          setInternalSelectedIds([]);
          if (onChange) onChange([]);
        }
      },
      getSelected: () => options.filter((o) => selectedIds.includes(o.value)).map((o) => ({ ...o, checked: true })),
    }),
    [options, selectedIds, isControlled, onChange]
  );

  // Render — IMPORTANT: key for each child uses the option.value (stable)
  return (
    <div className={className} style={style}>
      {displayOptions.map((opt) => (
        <label
          key={opt.value}                   // <- fixed: unique key here
          style={{ display: "flex", alignItems: "center", cursor: "pointer", gap: 8, marginBottom: 6 }}
        >
          <input
            type="checkbox"
            checked={!!opt.checked}
            onChange={() => toggleValue(opt.value)}
          />
          <span>{opt.label}</span>
        </label>
      ))}
    </div>
  );
});

export default MultiCheckboxSelect;
