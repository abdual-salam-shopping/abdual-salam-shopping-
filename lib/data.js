export const shop = {
  name: "Abdul Salam Handicrafts",
  owner: "Malik Atif Ali",
  address: "Asad Market, Bazar Mohalla, Hafizabad",
  phones: ["0314-4551419", "0312-9140628", "0312-9139809"],
  whatsapp: "923124551419", // international format, no + or spaces
  mapQuery: "Bazar Mohalla, Hafizabad",
};

export const categories = [
  { key: "all", label: "All Pieces" },
  { key: "panel", label: "Embroidered Panels" },
  { key: "pouch", label: "Bridal Pouches" },
  { key: "tassel", label: "Beaded Tassels" },
  { key: "mat", label: "Handwoven Mats" },
];

export const products = [
  {
    id: "green-floral-panel",
    cat: "panel",
    chip: "Panel",
    title: "Green Floral Rilli Panel",
    desc: "Hand-embroidered cotton panel, scalloped border, floral motif.",
    img: "/images/panel-green.jpg",
  },
  {
    id: "rani-marigold-diamond",
    cat: "panel",
    chip: "Panel",
    title: "Rani & Marigold Diamond Weave",
    desc: "Dense diamond-stitch pattern in rani pink and marigold thread.",
    img: "/images/panel-diamond-1.jpg",
  },
  {
    id: "red-concentric-diamond",
    cat: "panel",
    chip: "Panel",
    title: "Red Concentric Diamond Panel",
    desc: "Layered diamond medallion in red, green and indigo thread.",
    img: "/images/panel-diamond-2.jpg",
  },
  {
    id: "three-tone-lattice",
    cat: "panel",
    chip: "Panel",
    title: "Three-Tone Diamond Lattice",
    desc: "Bold lattice in pink, orange and green with woven trim edge.",
    img: "/images/panel-diamond-3.jpg",
  },
  {
    id: "mirror-coin-pouch",
    cat: "pouch",
    chip: "Pouch",
    title: "Mirror & Coin Bridal Pouch",
    desc: "Sequin and mirror-work clutch with silver coin fringe.",
    img: "/images/pouch-1.jpg",
  },
  {
    id: "sequin-flower-clutch",
    cat: "pouch",
    chip: "Pouch",
    title: "Sequin Flower Clutch",
    desc: "Gold sequin ground with a beaded purple flower centrepiece.",
    img: "/images/pouch-2.jpg",
  },
  {
    id: "silver-leaf-clutch",
    cat: "pouch",
    chip: "Pouch",
    title: "Silver Leaf Sequin Clutch",
    desc: "Gold sequin dotting with a silver-leaf embroidered branch.",
    img: "/images/pouch-3.jpg",
  },
  {
    id: "maroon-jhumkay",
    cat: "tassel",
    chip: "Tassel",
    title: "Maroon Beaded Jhumkay",
    desc: "Set of beaded tassels on gold cord, glass drop finish.",
    img: "/images/tassel-maroon.jpg",
  },
  {
    id: "rainbow-jhumkay",
    cat: "tassel",
    chip: "Tassel",
    title: "Rainbow Beaded Jhumkay",
    desc: "Multicolour beaded tassel set, glass drops, gold cord.",
    img: "/images/tassel-rainbow.jpg",
  },
  {
    id: "marigold-jhumkay",
    cat: "tassel",
    chip: "Tassel",
    title: "Marigold Beaded Jhumkay",
    desc: "Cream-gold beaded tassel set, glass drop finish.",
    img: "/images/tassel-yellow.jpg",
  },
  {
    id: "violet-jhumkay",
    cat: "tassel",
    chip: "Tassel",
    title: "Violet Beaded Jhumkay",
    desc: "Deep violet beaded tassel set with gold-tipped drops.",
    img: "/images/tassel-purple.jpg",
  },
  {
    id: "pink-beige-mat",
    cat: "mat",
    chip: "Mat",
    title: "Pink & Beige Woven Mat",
    desc: "Handwoven pom-pom mat, star motif, fringed edge.",
    img: "/images/mat-1.jpg",
  },
  {
    id: "rose-star-mat",
    cat: "mat",
    chip: "Mat",
    title: "Rose Star Woven Mat",
    desc: "Thick-pile handwoven mat, deep fringe on all sides.",
    img: "/images/mat-2.jpg",
  },
];

export function waLink(whatsapp, text) {
  const base = `https://wa.me/${whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
