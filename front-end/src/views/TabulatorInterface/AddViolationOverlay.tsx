import { useState } from "react";
import styles from "./TabulatorDashboard.module.css";

type AddViolationOverlayProps = {
  onClose: () => void;
  onSave: (violations: string[]) => void;
};

export const AddViolationOverlay = ({
  onClose,
  onSave,
}: AddViolationOverlayProps) => {
  const [selectedViolations, setSelectedViolations] = useState<string[]>([]);
  const [selectedPenalty, setSelectedPenalty] = useState<string>("");

  const violations = [
    { id: "v1", label: "Violation 1", penalty: -10 },
    { id: "v2", label: "Violation 2", penalty: -20 },
    { id: "v3", label: "Violation 3", penalty: -30 },
    { id: "v4", label: "Violation 4", penalty: -40 },
  ];

  const toggleViolation = (id: string) => {
    setSelectedViolations((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const handleAddViolation = () => {
    const selectedLabels = selectedViolations.map(
      (vId) => violations.find((v) => v.id === vId)?.label || ""
    );
    onSave(selectedLabels);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.modalTitle}>Add Violation</h2>

        {/* Dropdown */}
        <label className={styles.label}>Violation Type</label>
        <select
          className={styles.select}
          value={selectedPenalty}
          onChange={(e) => setSelectedPenalty(e.target.value)}
        >
          <option value="">Select Violations</option>
          {violations.map((v) => (
            <option key={v.id} value={v.penalty}>
              {v.penalty}
            </option>
          ))}
        </select>

        {/* Checkbox list */}
        <div className={styles.checkboxContainer}>
          {violations.map((v) => (
            <label key={v.id} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={selectedViolations.includes(v.id)}
                onChange={() => toggleViolation(v.id)}
                className={styles.checkbox}
              />
              {v.label}
            </label>
          ))}
        </div>

        {/* Buttons */}
        <div className={styles.buttonGroup}>
          <button onClick={onClose} className={styles.cancelButton}>
            Cancel
          </button>
          <button onClick={handleAddViolation} className={styles.addButton}>
            Add Violation
          </button>
        </div>
      </div>
    </div>
  );
};
