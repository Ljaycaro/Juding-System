import { useState } from "react";
import { AddCircle } from "iconsax-reactjs";
import html2pdf from "html2pdf.js";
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

  // PDF Export Function
  const handleExportPDF = () => {
    const eventTitle = document.querySelector("h2")?.textContent || "Event Report";
    const element = document.getElementById("pdf-content");

    const header = document.getElementById("pdf-header");
    if (header) header.style.display = "block"; // show only during export

    const options = {
      margin: 0.5,
      filename: `${eventTitle}_Results.pdf`,
      image: { type:"jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    if (element) {
      (html2pdf() as any)
        .set(options)
        .from(element)
        .save()
        .then(() => {
          if (header) header.style.display = "none"; // hide again after export
        });
    }
  };

  return (
    <div>
      <div id="pdf-content">
        {/* Hidden header for PDF only */}
        <div id="pdf-header" className={styles["pdf-header"]}>
          <h3 style={{ color: "#A7080A", fontWeight: "bold" }}>
            {document.querySelector("h2")?.textContent || "Event Title"}
          </h3>
        </div>

        {/* Table */}
        <div className={`${styles["table-container"]}`}>
          <table className="table table-borderless mb-0 align-middle">
            <thead>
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
                <tr key={idx}>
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
                      className="btn p-2 border-0 bg-transparent"
                    >
                      <AddCircle size="22" />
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
      </div>

      {/* Action Buttons (right side) */}
      <div className={styles.actionButtons}>
        <button onClick={handleExportPDF} className={styles.exportBtn}>
          Export PDF
        </button>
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
