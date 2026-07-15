import Image from "next/image";

export default function About() {
  return (
    <>
      <section className="about section" id="about">
        <div className="wrap">
          <div>
            <span className="tag">Our Story</span>
            <h2>Every pattern carries a hand.</h2>
            <p>
              Abdul Salam Handicrafts began as a general store on this same
              street — and over time became something more focused: a home
              for hand-embroidery and traditional craftsmanship. Every
              panel, pouch, and tassel you see here is made stitch by
              stitch, the way it&apos;s been done in this region for
              generations. No two pieces come out quite the same, and
              that&apos;s the point.
            </p>
            <p>Run by Malik Atif Ali, from Asad Market, Bazar Mohalla, Hafizabad.</p>
            <div className="about-stats">
              <div>
                <strong>4</strong>
                <span>Craft Collections</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Handmade</span>
              </div>
              <div>
                <strong>3-Day</strong>
                <span>Exchange Window</span>
              </div>
            </div>
          </div>
          <div className="about-img">
            <Image
              src="/images/panel-green.jpg"
              alt="Hand-embroidered green floral rilli panel"
              width={600}
              height={545}
            />
          </div>
        </div>
      </section>
      <div className="stitch-band"></div>
    </>
  );
}
