import { shop, waLink } from "@/lib/data";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="brand">
          <span className="mark"></span>
          {shop.name}
        </div>
        <p>
          Hand-embroidered rilli, bridal pouches, beaded tassels &amp; woven
          mats — Hafizabad.
        </p>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={waLink(shop.whatsapp)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      💬
    </a>
  );
}
