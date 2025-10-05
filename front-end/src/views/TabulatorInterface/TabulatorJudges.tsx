type Props = {
  eventId: string;
};

type JudgeScore = {
  team: string;
  musicality: number;
  interpretation: number;
  stage: number;
  audience: number;
  total: number;
  rank: number;
};

type JudgeData = {
  judge: string;
  scores: JudgeScore[];
};

export const TabulatorJudges = ({ eventId }: Props) => {
  // Mock judges data (you can later fetch this by eventId)
  const judgesData: JudgeData[] = [
    {
      judge: "Ethan Gamotoy",
      scores: [
        { team: "CEAT", musicality: 40, interpretation: 30, stage: 20, audience: 10, total: 100, rank: 1 },
        { team: "CHS", musicality: 40, interpretation: 30, stage: 10, audience: 10, total: 90, rank: 2 },
      ],
    },
    {
      judge: "Derick Ramsay",
      scores: [
        { team: "CEAT", musicality: 40, interpretation: 30, stage: 20, audience: 10, total: 100, rank: 1 },
        { team: "CHS", musicality: 40, interpretation: 30, stage: 10, audience: 10, total: 90, rank: 2 },
      ],
    },
  ];

  return (
    <div>
      {judgesData.map((judge, idx) => (
        <div key={idx} className="mb-4 border p-3 rounded shadow-sm">
          <h5 className="mb-3">Judge: {judge.judge}</h5>
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>Team</th>
                <th>Musicality (40%)</th>
                <th>Interpretation (30%)</th>
                <th>Stage Deportment (20%)</th>
                <th>Audience Impact (10%)</th>
                <th>Total</th>
                <th>Ranking</th>
              </tr>
            </thead>
            <tbody>
              {judge.scores.map((s, i) => (
                <tr key={i}>
                  <td>{s.team}</td>
                  <td>{s.musicality}</td>
                  <td>{s.interpretation}</td>
                  <td>{s.stage}</td>
                  <td>{s.audience}</td>
                  <td>{s.total}</td>
                  <td>{s.rank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};
