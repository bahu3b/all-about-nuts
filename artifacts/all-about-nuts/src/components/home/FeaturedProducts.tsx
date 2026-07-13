import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import cashewsImg from "../../assets/product-cashews.png";
import almondsImg from "../../assets/product-almonds.png";
import pistachiosImg from "../../assets/product-pistachios.png";
import fruitsImg from "../../assets/cat-fruits.png";
import nutsImg from "../../assets/cat-nuts.png";
import giftingImg from "../../assets/cat-gifting.png";
import comboImg from "../../assets/cat-combo.png";

const UNSPLASH = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=480&h=360&q=80`;

const products = [
  {
    category: "NUTS AND SEEDS",
    badge: "ARTISANAL ROAST",
    name: "Premium Cashews (Kaju)",
    tagline: "Handpicked from coastal Karnataka farms.",
    img: cashewsImg,
    local: true,
  },
  {
    category: "NUTS AND SEEDS",
    badge: "DAILY ESSENTIAL",
    name: "California Almonds (Badam)",
    tagline: "Sorted and quality-cleared in Tilakwadi.",
    img: almondsImg,
    local: true,
  },
  {
    category: "NUTS AND SEEDS",
    badge: "100% ORGANIC",
    name: "Roasted Pistachios",
    tagline: "Perfectly salted for a delightful crunch.",
    img: pistachiosImg,
    local: true,
  },
  {
    category: "NUTS AND SEEDS",
    badge: "BEST SELLER",
    name: "Kashmiri Walnut Kernels",
    tagline: "Sourced from organic high-altitude orchards.",
    img: UNSPLASH("photo-1563412885-139e4d4e5d6e"),
    local: false,
  },
  {
    category: "DRY FRUITS",
    badge: "PREMIUM IMPORT",
    name: "Royal Afghan Fig Crowns",
    tagline: "Sun-dried on traditional Afghan stone beds.",
    img: UNSPLASH("photo-1601379329542-31c59347e2b4"),
    local: false,
  },
  {
    category: "DRY FRUITS",
    badge: "SOFT & MOIST",
    name: "Medjool Dates (Khajur)",
    tagline: "Sourced from elite palm farms.",
    img: UNSPLASH("photo-1559181567-c3190ca9d5b4"),
    local: false,
  },
  {
    category: "DRY FRUITS",
    badge: "UNSULFURED",
    name: "Sun-Dried Jardalu Apricots",
    tagline: "High-altitude cold orchards of Northern India.",
    img: UNSPLASH("photo-1595475884562-073c30d45670"),
    local: false,
  },
  {
    category: "DRY FRUITS",
    badge: "LOCALLY SOURCED",
    name: "Plump Seedless Black Raisins",
    tagline: "Handpicked from select vineyards nearby.",
    img: UNSPLASH("photo-1615485925600-97237c4fc1ec"),
    local: false,
  },
  {
    category: "GIFTING",
    badge: "BESPOKE GIFTING",
    name: "Signature Royal Gift Chest",
    tagline: "Bespoke hand-crafted boxes, assembled here.",
    img: giftingImg,
    local: true,
  },
  {
    category: "COMBO PACKS",
    badge: "WELLNESS BLEND",
    name: "Premium Dry Fruit & Seed Mix",
    tagline: "Mixed daily at our Mangalwar Peth store.",
    img: comboImg,
    local: true,
  },
  {
    category: "COMBO PACKS",
    badge: "FESTIVE CLASSIC",
    name: "Belgavi Special Festive Platter",
    tagline: "Hand-sorted and curated local celebration mix.",
    img: nutsImg,
    local: true,
  },
];

const categoryColors: Record<string, string> = {
  "NUTS AND SEEDS": "bg-[#2F3B2A] text-[#F7F1E6]",
  "DRY FRUITS": "bg-[#B85C38] text-[#F7F1E6]",
  "GIFTING": "bg-[#D9A441] text-[#22201C]",
  "COMBO PACKS": "bg-[#22201C] text-[#F7F1E6]",
};

export function FeaturedProducts() {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-center"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Our Most Loved</h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-muted-foreground mb-14 text-sm"
        >
          A catalog of what we stock. Call us to order.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((prod, i) => (
            <motion.div
              key={prod.name}
              data-testid={`card-product-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm border border-border/40 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={prod.img}
                  alt={prod.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = nutsImg;
                  }}
                />
                <span className="absolute top-3 left-3 text-[10px] font-medium tracking-widest px-2 py-1 rounded-full bg-[#2F3B2A]/80 text-[#D9A441]">
                  {prod.badge}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-grow">
                <p className={`text-[9px] font-semibold tracking-widest px-2 py-0.5 rounded-full inline-flex self-start mb-3 ${categoryColors[prod.category]}`}>
                  {prod.category}
                </p>
                <h3 className="font-serif text-base text-foreground leading-snug mb-1">{prod.name}</h3>
                <div className="flex items-start gap-1 text-muted-foreground text-xs mb-4">
                  <MapPin className="w-3 h-3 mt-0.5 shrink-0" />
                  <span className="line-clamp-2">{prod.tagline}</span>
                </div>
                <div className="mt-auto pt-3 border-t border-border/40 flex items-center justify-between">
                  <a
                    href="tel:9547927111"
                    data-testid={`btn-call-${i}`}
                    className="text-xs font-medium text-[#B85C38] hover:text-[#2F3B2A] transition-colors flex items-center gap-1 group/btn"
                  >
                    Call to Order
                    <ArrowRight className="w-3 h-3 translate-x-0 group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
