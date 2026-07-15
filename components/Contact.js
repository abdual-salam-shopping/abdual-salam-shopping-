import { shop, waLink } from "@/lib/data";

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    shop.mapQuery
  )}&output=embed`;

  return (
    <section className="contact section" id="contact">
      <div className="wrap">
        <div className="contact-card">
          <h3>Visit or Order</h3>
          <div className="contact-row">
            <span className="label">Shop</span>
            <span>{shop.name}</span>
          </div>
          <div className="contact-row">
            <span className="label">Owner</span>
            <span>{shop.owner}</span>
          </div>
          <div className="contact-row">
            <span className="label">Address</span>
            <span>{shop.address}</span>
          </div>
          <div className="contact-row">
            <span className="label">Phone</span>
            <span>{shop.phones[0]}</span>
          </div>
          <div className="contact-row">
            <span className="label">Phone</span>
            <span>
              {shop.phones[1]} / {shop.phones[2]}
            </span>
          </div>
          <div className="contact-row">
            <span className="label">Exchange</span>
            <span>Within 3 days of purchase</span>
          </div>
          <a
            className="btn btn-primary"
            style={{ marginTop: "14px" }}
            href={waLink(shop.whatsapp)}
            target="_blank"
            rel="noreferrer"
          >
            Message on WhatsApp
          </a>
        </div>
        <div className="map-box">
          <iframe src={mapSrc} loading="lazy" title="Shop location map" />
        </div>
      </div>
    </section>
  );
}
