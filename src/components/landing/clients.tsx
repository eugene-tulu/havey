export function Clients() {
  return (
    <section className="clients" id="industries">
      <div className="band">
        <div className="eye">Who We Serve</div>
        <h2>
          Different workplaces.
          <br />
          Different physical demands.
        </h2>
        <p>
          From offices to factories, we support
          <br />
          organisations across industries.
        </p>
      </div>
      <figure>
        <img
          src="/images/client-banking.webp"
          alt="Banking & Financial Services"
        />
        <figcaption>
          Banking &amp;
          <br />
          Financial Services
        </figcaption>
      </figure>
      <figure>
        <img
          src="/images/client-manufacturing.webp"
          alt="Manufacturing & Industrial"
        />
        <figcaption>
          Manufacturing &amp;
          <br />
          Industrial
        </figcaption>
      </figure>
      <figure>
        <img src="/images/client-healthcare.webp" alt="Healthcare" />
        <figcaption>Healthcare</figcaption>
      </figure>
      <figure>
        <img src="/images/client-logistics.webp" alt="Logistics & Distribution" />
        <figcaption>
          Logistics &amp;
          <br />
          Distribution
        </figcaption>
      </figure>
    </section>
  );
}
