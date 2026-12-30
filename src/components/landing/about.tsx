export function AboutIntro({
  headingLevel = "h2",
}: {
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;

  return (
    <div className="head">
      <div>
        <div className="eye">About Us</div>
        <Heading>
          Workplace health
          <br />
          is business health.
        </Heading>
      </div>
      <p>
        Havey Rehab Excellence Centre is an independent workplace health and
        ergonomics consultancy. We help organisations identify, assess and
        address work-related physical health risks. We start in Kenya, with an
        ambition to grow across East Africa and Africa.
      </p>
    </div>
  );
}

export function About({
  headingLevel = "h2",
}: {
  headingLevel?: "h1" | "h2";
}) {
  return (
    <section className="sec" id="about">
      <AboutIntro headingLevel={headingLevel} />
      <div className="tiles two">
        <div>
          <h3>Vision</h3>
          <p>
            To become a leading provider of workplace ergonomics and
            occupational musculoskeletal health solutions, transforming how
            organisations protect employee health and physical performance
            across Africa.
          </p>
        </div>
        <div>
          <h3>Mission</h3>
          <p>
            To help organisations prevent work-related musculoskeletal
            disorders, improve workplace environments and promote sustainable
            employee health through evidence-informed ergonomic interventions,
            professional education, preventive healthcare and integrated
            rehabilitation.
          </p>
        </div>
      </div>

      <div className="tiles three">
        <div>
          <h3>Professional excellence</h3>
          <p>
            High professional standards, technical competence and quality in
            every service.
          </p>
        </div>
        <div>
          <h3>Evidence-informed practice</h3>
          <p>
            Guided by scientific evidence, expertise and practical workplace
            realities.
          </p>
        </div>
        <div>
          <h3>Prevention first</h3>
          <p>
            Early identification and risk reduction before problems become
            established.
          </p>
        </div>
        <div>
          <h3>Innovation and improvement</h3>
          <p>
            Modern assessment, digital health tools and continuous improvement.
          </p>
        </div>
        <div>
          <h3>Integrity and confidentiality</h3>
          <p>
            We respect employee privacy, handle information responsibly and
            stay accountable.
          </p>
        </div>
        <div>
          <h3>Partnership</h3>
          <p>
            We work alongside employers, employees, clinicians and industry
            partners.
          </p>
        </div>
      </div>
    </section>
  );
}
