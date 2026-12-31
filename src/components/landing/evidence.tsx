import {
  evidenceNote,
  evidenceProof,
  evidenceQuote,
  evidenceStats,
} from "@/content/evidence";

export function Evidence() {
  return (
    <section className="sec evidence" id="evidence">
      <div className="head">
        <div>
          <div className="eye">The case for acting now</div>
          <h2>
            The cost is already
            <br />
            at work.
          </h2>
        </div>
        <p>
          Musculoskeletal pain is near-universal in the workforces we serve —
          and most of its cost never reaches a claim form.
        </p>
      </div>

      <div className="stats">
        {evidenceStats.map((stat) => (
          <div className="stat" key={stat.value}>
            <strong>
              {stat.value.replace("%", "")}
              <span className="stat-percent">%</span>
            </strong>
            <p>{stat.label}</p>
            <a href={stat.href} target="_blank" rel="noreferrer">
              {stat.source} ↗
            </a>
          </div>
        ))}
      </div>

      <div className="evidence-foot">
        <blockquote>“{evidenceQuote}”</blockquote>
        <p className="evidence-note">{evidenceNote}</p>
      </div>

      <p className="evidence-proof">{evidenceProof}</p>
    </section>
  );
}
