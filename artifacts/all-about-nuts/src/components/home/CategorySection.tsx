import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import catNuts from "@/assets/cat-nuts.png";
import catFruits from "@/assets/cat-fruits.png";
import catGifting from "@/assets/cat-gifting.png";
import catCombo from "@/assets/cat-combo.png";

const categories = [
  { name: "Nuts & Seeds", image: catNuts },
  { name: "Dry Fruits", image: catFruits },
  { name: "Gifting", image: catGifting },
  { name: "Combo Packs", image: catCombo },
];

export function CategorySection() {
  return (
    <section id="categories" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Shop by Category</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer block h-full"
            >
              <div className="bg-card rounded-xl overflow-hidden shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-md h-full flex flex-col border border-border/40">
                <div className="aspect-square w-full overflow-hidden relative bg-muted">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <div className="p-6 flex items-center justify-between mt-auto bg-card">
                  <h3 className="font-serif text-xl text-foreground group-hover:text-primary transition-colors">{cat.name}</h3>
                  <ArrowRight className="w-5 h-5 text-ring opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}