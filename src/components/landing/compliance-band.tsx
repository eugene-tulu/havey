import { complianceItems } from "@/content/services";
import { site } from "@/content/site";

export function ComplianceBand() {
  return (
    <section className="sec compliance" id="compliance">
      <div className="head">
        <div>
          <div className="eye">OSH Act 2007</div>
          <h2>
            Your audit asks for evidence.
            <br />
            We help you document it.
          </h2>
        </div>
        <p>{site.auditNote}</p>
      </div>
      <div className="tiles three">
        {complianceItems.map((item) => (
          <div key={item.section}>
            <span className="compliance-ref">{item.section}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
