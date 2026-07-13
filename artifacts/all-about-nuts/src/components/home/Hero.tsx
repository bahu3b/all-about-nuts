import { motion } from "framer-motion";
import heroImg from "@/assets/hero.png";

export function Hero() {
  const scrollToProducts = () => {
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-primary/10">
      <div className="absolute inset-0 z-0">
        <img src={heroImg} alt="Premium dry fruits and nuts" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center text-primary-foreground">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight font-light drop-shadow-sm">
            From Belgavi's finest farms to your table
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide text-primary-foreground/90 max-w-xl mx-auto">
            Handpicked nuts and dry fruits, sourced with care since the beginning
          </p>
          <div className="pt-8">
            <button 
              onClick={scrollToProducts}
              className="bg-ring hover:bg-[#A04A2A] text-white px-8 py-4 rounded-none text-sm font-medium tracking-wider transition-all duration-300 hover:-translate-y-1 hover:shadow-xl uppercase"
            >
              Explore the Range
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}