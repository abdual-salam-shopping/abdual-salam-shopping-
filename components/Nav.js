import { shop, waLink } from "@/lib/data";

export default function Nav() {
  return (
    <>
      <header className="site-nav">
        <div className="nav-inner">
          <div className="brand">
            <span className="mark"></span>
            {shop.name}
          </div>
          <nav className="nav-links">
            <a href="#collections">Collections</a>
            <a href="#about">Our Story</a>
            <a href="#contact">Visit / Contact</a>
          </nav>
          <a className="nav-cta" href={waLink(shop.whatsapp)} target="_blank" rel="noreferrer">
            WhatsApp Us
          </a>
        </div>
      </header>
      <div className="stitch-band"></div>
    </>
  );
}
