import Image from "next/image";
import { shop, waLink } from "@/lib/data";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div>
          <div className="eyebrow">Hafizabad · Made by Hand</div>
          <h1>
            Thread by thread,
            <br />
            <em>stitched</em> in Hafizabad.
          </h1>
          <p className="lead">
            Hand-embroidered rilli panels, mirror-work bridal pouches, beaded
            tassels and handwoven mats — each piece made the old way, by
            hand, at {shop.address}.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={waLink(shop.whatsapp)} target="_blank" rel="noreferrer">
              Order on WhatsApp
            </a>
            <a className="btn btn-outline" href="#collections">
              Browse Collections
            </a>
          </div>
        </div>
        <div className="hero-collage">
          <Image
            className="tall"
            src="/images/panel-diamond-2.jpg"
            alt="Hand-embroidered red diamond rilli panel"
            width={500}
            height={700}
          />
          <Image
            className="short"
            src="/images/pouch-1.jpg"
            alt="Mirror-work bridal pouch"
            width={500}
            height={333}
          />
          <Image
            className="short"
            src="/images/tassel-purple.jpg"
            alt="Purple beaded tassels"
            width={500}
            height={333}
          />
        </div>
      </div>
    </section>
  );
}
