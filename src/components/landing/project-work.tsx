const rows = [
  "Ergonomic workshop, 1–2 hours, 25 people",
  "Ergonomic workshop, half day, 50 people",
  "Ergonomic workshop, full day, 75 people",
  "Workspace assessment: small / medium / large office",
  "Individual ergonomic assessment",
  "Individual MSK screening",
  "On-site physiotherapy clinic, half day",
  "Workplace observation and technical report",
  "Specialised workshop, virtual or in person",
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
          {rows.map((label) => (
            <tr key={label}>
              <td>{label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
