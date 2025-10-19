import { useEffect, useState } from "react";
import styles from "./TabulatorDashboard.module.css";
import { ViolationServiceProvider } from "../../api/ViolationServiceProvider";
import type { ViolationModel } from "../../models/ViolationModels"; // type-only import
import type { TeamViolationDeduction } from "../../hooks/useViolationFunctions";

type AddViolationOverlayProps = {
  onClose: () => void;
  onSave: (violations_id: number[]) => void;
  team_id : number,
  team_violation : TeamViolationDeduction
  violations : ViolationModel[]
};

export const AddViolationOverlay = ({ onClose, onSave , team_id, team_violation, violations}: AddViolationOverlayProps) => {
  //const [violations, setViolations] = useState<ViolationModel[]>([]);
  const [selectedViolations, setSelectedViolations] = useState<number[]>([]);
  const [disableViolations, setDisableViolations] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // const fetchViolations = async () => {
    //   try {
    //     const data = await ViolationServiceProvider.getViolations();
    //     setViolations(data);
    //   } catch (err) {
    //     console.error(err);
    //     setError("Failed to load violations.");
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchViolations();

    if(!!team_violation[team_id]){
      const violations = team_violation[team_id];
      setDisableViolations(violations.violation_ids);
      console.log(violations);
    }


  }, [team_id, team_id, violations]);

  const toggleViolation = (id: number) => {
    setSelectedViolations((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const handleAddViolation = () => {
    onSave(selectedViolations);
    onClose();
  };

  if (loading) {
    return (
      <div className={styles.overlay}>
        <div className={styles.modal}>
          <p>Loading violations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.overlay}>
        <div className={styles.modal}>
          <p className="text-red-600">{error}</p>
          <button onClick={onClose} className={styles.cancelButton}>
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.modalTitle}>Add Violation</h2>

        {/* Checkbox list from backend */}
        <div className={styles.checkboxContainer}>
          {violations.length > 0 ? (
            violations.map((v) => (
              <label key={v.id} className={`${styles.checkboxLabel} ${!!disableViolations.find((id) => id == v.id) ? 'text-muted' : ''}`}>
                <input
                  type="checkbox"
                  checked={selectedViolations.includes(v.id)}
                  onChange={() => toggleViolation(v.id)}
                  className={styles.checkbox}
                  disabled={!!disableViolations.find((id) => id == v.id)}
                />
                {v.violationName} — <span className={`text-red-500`}>-{v.deduction}</span>
              </label>
            ))
          ) : (
            <p>No violations available.</p>
          )}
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
