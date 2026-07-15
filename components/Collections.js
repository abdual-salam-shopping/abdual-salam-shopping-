"use client";

import { useState } from "react";
import Image from "next/image";
import { categories, products, shop, waLink } from "@/lib/data";

export default function Collections() {
  const [active, setActive] = useState("all");

  const visible =
    active === "all" ? products : products.filter((p) => p.cat === active);

  return (
    <section className="section" id="collections">
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2>The Collections</h2>
            <p className="section-sub">
              Four kinds of handwork, each rooted in a different regional
              technique.
            </p>
          </div>
          <span className="tag">Handmade · Hafizabad</span>
        </div>

        <div className="filters">
          {categories.map((c) => (
            <button
              key={c.key}
              className={`filter-btn${active === c.key ? " active" : ""}`}
              onClick={() => setActive(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid">
          {visible.map((p) => (
            <div className="card" key={p.id}>
              <div className="img-wrap">
                <span className="cat-chip">{p.chip}</span>
                <Image src={p.img} alt={p.title} width={400} height={400} />
              </div>
              <div className="card-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="card-foot">
                  <span className="price">Ask price</span>
                  <a
                    className="order-link"
                    href={waLink(shop.whatsapp, `I'm interested in the ${p.title}`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Order →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
