import styles from "./TabulatorDashboard.module.css";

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
  violation: string;
  finalTotal: number;
  finalRank: number;
};

export const TabulatorCombined = ({ eventId }: Props) => {
  // Mock combined data
  const combinedData: CombinedRow[] = [
    {
      team: "CEAT",
      judge1: 1,
      judge2: 2,
      judge3: 3,
      total: 5,
      initialRank: 2,
      violation: "❌",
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
      violation: "❌",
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
      violation: "❌",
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
      violation: "❌",
      finalTotal: 750,
      finalRank: 3,
    },
  ];

  return (
    <div>
      {/* Table container */}
      <div className="border rounded p-3 shadow-sm bg-white">
        <table className="table table-bordered table-striped mb-0">
          <thead className="table-light">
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
                <td className="text-center">{row.violation}</td>
                <td>{row.finalTotal}</td>
                <td className="fw-bold text-danger">{row.finalRank}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Action buttons */}
      <div className="d-flex justify-content-end mt-4 gap-2">
        <button className={styles.backBtn}>Export PDF</button>
        <button className={styles["open-button"]}>Save</button>
      </div>
    </div>
  );
};
