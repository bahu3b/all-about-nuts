import { motion } from "framer-motion";
import cashewsImg from "../../assets/product-cashews.png";
import almondsImg from "../../assets/product-almonds.png";
import pistachiosImg from "../../assets/product-pistachios.png";
import raisinsImg from "../../assets/cat-fruits.png";
import datesImg from "../../assets/cat-fruits.png";
import walnutsImg from "../../assets/cat-nuts.png";

const products = [
  {
    name: "Premium Cashews (Kaju)",
    desc: "Large, buttery, and naturally sweet.",
    img: cashewsImg,
  },
  {
    name: "California Almonds (Badam)",
    desc: "Crunchy and packed with essential nutrients.",
    img: almondsImg,
  },
  {
    name: "Roasted Pistachios",
    desc: "Perfectly salted for a delightful crunch.",
    img: pistachiosImg,
  },
  {
    name: "Afghan Raisins",
    desc: "Plump, naturally sweet, and sun-dried.",
    img: raisinsImg,
  },
  {
    name: "Medjool Dates (Khajur)",
    desc: "Soft, caramel-like texture and rich flavor.",
    img: datesImg,
  },
  {
    name: "Kashmiri Walnuts",
    desc: "Earthy, rich, and full of healthy fats.",
    img: walnutsImg,
  },
];

export function FeaturedProducts() {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Our Most Loved</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((prod, i) => (
            <motion.div
              key={prod.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div
                data-testid={`card-product-${i}`}
                className="bg-card rounded-xl h-full flex flex-col shadow-sm border border-border/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default overflow-hidden"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={prod.img}
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col items-center text-center flex-grow">
                  <h3 className="font-serif text-xl text-foreground mb-2">{prod.name}</h3>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    {prod.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
