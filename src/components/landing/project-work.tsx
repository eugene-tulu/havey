const rows: [string, string][] = [
  ["Ergonomic workshop, 1–2 hours, 25 people", "KSh 30,000"],
  ["Ergonomic workshop, half day, 50 people", "KSh 45,000"],
  ["Ergonomic workshop, full day, 75 people", "KSh 80,000"],
  [
    "Workspace assessment: small / medium / large office",
    "KSh 25,000 / 45,000 / 75,000",
  ],
  ["Individual ergonomic assessment", "KSh 3,000"],
  ["Individual MSK screening", "KSh 3,500"],
  ["On-site physiotherapy clinic, half day", "KSh 30,000"],
  ["Workplace observation and technical report", "KSh 20,000"],
  ["Specialised workshop, virtual or in person", "KSh 50,000"],
];

export function ProjectWork() {
  return (
    <section className="sec">
      <div className="head">
        <div>
          <div className="eye">Project Work</div>
          <h2>One-off services.</h2>
        </div>
        <p>
          Final pricing depends on employee numbers, sites, frequency, scope,
          travel and agreed deliverables. A wellness day covers vital signs, MSK
          screening and ergonomic education.
        </p>
      </div>
      <table>
        <tbody>
          {rows.map(([label, price]) => (
            <tr key={label}>
              <td>{label}</td>
              <td>{price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
