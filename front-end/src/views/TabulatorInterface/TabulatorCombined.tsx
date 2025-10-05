import { useState } from "react";
import { AddCircle } from "iconsax-reactjs";
import styles from "./TabulatorDashboard.module.css";
import { AddViolationOverlay } from "./AddViolationOverlay";

type Props = {
  eventId: string;
};

type CombinedRow = {
  team: string;
  judge1: number;
  judge2: number;
  judge3: number;
  total: number;
  initialRank: number;
  violation: string[];
  finalTotal: number;
  finalRank: number;
};

export const TabulatorCombined = ({ eventId }: Props) => {
  const [combinedData, setCombinedData] = useState<CombinedRow[]>([
    {
      team: "CEAT",
      judge1: 1,
      judge2: 2,
      judge3: 3,
      total: 5,
      initialRank: 2,
      violation: [],
      finalTotal: 875,
      finalRank: 2,
    },
    {
      team: "CHS",
      judge1: 2,
      judge2: 1,
      judge3: 1,
      total: 4,
      initialRank: 1,
      violation: [],
      finalTotal: 1000,
      finalRank: 1,
    },
    {
      team: "CEAS",
      judge1: 4,
      judge2: 4,
      judge3: 2,
      total: 10,
      initialRank: 3,
      violation: [],
      finalTotal: 750,
      finalRank: 3,
    },
    {
      team: "BC",
      judge1: 3,
      judge2: 3,
      judge3: 4,
      total: 10,
      initialRank: 3,
      violation: [],
      finalTotal: 750,
      finalRank: 3,
    },
  ]);

  const [openModalIndex, setOpenModalIndex] = useState<number | null>(null);

  const handleAddViolation = (index: number, violations: string[]) => {
    const updated = [...combinedData];
    updated[index].violation = violations;
    setCombinedData(updated);
    setOpenModalIndex(null);
  };

  return (
    <div>
      {/* Table */}
      <div className="border rounded p-3 shadow-sm bg-white">
        <table className="table table-borderless mb-0 align-middle">
          <thead style={{ borderBottom: "2px solid #f0f0f0" }}>
            <tr>
              <th>Team</th>
              <th>Judge 1</th>
              <th>Judge 2</th>
              <th>Judge 3</th>
              <th>Total</th>
              <th>Initial Rank</th>
              <th>Violation</th>
              <th>Final Total</th>
              <th className="text-danger">Final Rank</th>
            </tr>
          </thead>
          <tbody>
            {combinedData.map((row, idx) => (
              <tr key={idx} className="border-bottom">
                <td>{row.team}</td>
                <td>{row.judge1}</td>
                <td>{row.judge2}</td>
                <td>{row.judge3}</td>
                <td>{row.total}</td>
                <td>{row.initialRank}</td>

                {/* Add Violation Button */}
                <td className="text-center">
                  <button
                    onClick={() => setOpenModalIndex(idx)}
                    className="btn p-0 border-0 bg-transparent"
                  >
                    <AddCircle size="22"  variant="Bold" />
                  </button>

                  {row.violation.length > 0 && (
                    <ul className="mt-2 mb-0 text-start small list-unstyled">
                      {row.violation.map((v) => (
                        <li key={v}>• {v}</li>
                      ))}
                    </ul>
                  )}
                </td>

                <td>{row.finalTotal}</td>
                <td className="fw-bold text-danger">{row.finalRank}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="d-flex justify-content-end mt-4 gap-2">
        <button className={styles.backBtn}>Export PDF</button>
        <button className={styles["open-button"]}>Save</button>
      </div>

      {/* Overlay Modal */}
      {openModalIndex !== null && (
        <AddViolationOverlay
          onClose={() => setOpenModalIndex(null)}
          onSave={(violations) => handleAddViolation(openModalIndex, violations)}
        />
      )}
    </div>
  );
};
