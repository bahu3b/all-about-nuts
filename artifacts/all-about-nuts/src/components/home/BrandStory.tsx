import { motion } from "framer-motion";

const testimonials = [
  { quote: "The almonds here are unlike anything I've bought elsewhere. Genuinely fresh.", author: "Priya M., Belgavi" },
  { quote: "I've been buying from here for years. Their dry fruit gift boxes are always a hit.", author: "Rohit K., Dharwad" },
  { quote: "You can tell the difference immediately. No chemical smell, just pure nuts.", author: "Anita S., Belgavi" },
];

export function BrandStory() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl text-foreground mb-8"
          >
            A Simple Belief
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl leading-relaxed text-muted-foreground font-light"
          >
            All About Nuts started with a simple belief — that the finest nuts and dry fruits deserve to be treated with the same care as any artisan product. Based in Mangalwar Peth, Tilakwadi, Belgavi, we source directly from farms and orchards across Karnataka and beyond. Every batch is handpicked, freshly packed, and delivered with the quiet confidence of a family that has loved good food all its life.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.2 }}
              className="bg-card p-8 rounded-xl shadow-sm border border-border/50 text-center flex flex-col"
            >
              <div className="text-accent text-4xl font-serif leading-none mb-4">"</div>
              <p className="text-foreground italic mb-6 flex-grow leading-relaxed">{test.quote}</p>
              <p className="text-sm font-medium text-muted-foreground">— {test.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}