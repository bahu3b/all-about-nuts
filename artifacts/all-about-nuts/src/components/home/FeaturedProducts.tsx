import { motion } from "framer-motion";

const products = [
  { name: "Premium Cashews (Kaju)", desc: "Large, buttery, and naturally sweet." },
  { name: "California Almonds (Badam)", desc: "Crunchy and packed with essential nutrients." },
  { name: "Roasted Pistachios", desc: "Perfectly salted for a delightful crunch." },
  { name: "Afghan Raisins", desc: "Plump, naturally sweet, and sun-dried." },
  { name: "Medjool Dates (Khajur)", desc: "Soft, caramel-like texture and rich flavor." },
  { name: "Kashmiri Walnuts", desc: "Earthy, rich, and full of healthy fats." },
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
              <div className="bg-card p-8 rounded-xl h-full flex flex-col items-center justify-center text-center shadow-sm border border-border/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default">
                <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-6">
                  <span className="font-serif text-2xl text-primary">{prod.name.charAt(0)}</span>
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">{prod.name}</h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {prod.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}