import { useEffect, useState } from "react";
import styles from "./TabulatorDashboard.module.css";
import { ViolationServiceProvider } from "../../api/ViolationServiceProvider";
import type { ViolationModel } from "../../models/ViolationModels"; // type-only import

type AddViolationOverlayProps = {
  onClose: () => void;
  onSave: (violations: string[]) => void;
};

export const AddViolationOverlay = ({ onClose, onSave }: AddViolationOverlayProps) => {
  const [violations, setViolations] = useState<ViolationModel[]>([]);
  const [selectedViolations, setSelectedViolations] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchViolations = async () => {
      try {
        const data = await ViolationServiceProvider.getViolations();
        setViolations(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load violations.");
      } finally {
        setLoading(false);
      }
    };
    fetchViolations();
  }, []);

  const toggleViolation = (id: number) => {
    setSelectedViolations((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const handleAddViolation = () => {
    const selectedLabels = selectedViolations.map(
      (id) => violations.find((v) => v.id === id)?.violationName || ""
    );
    onSave(selectedLabels);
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
              <label key={v.id} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={selectedViolations.includes(v.id)}
                  onChange={() => toggleViolation(v.id)}
                  className={styles.checkbox}
                />
                {v.violationName} — <span className="text-red-500">-{v.deduction}</span>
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
