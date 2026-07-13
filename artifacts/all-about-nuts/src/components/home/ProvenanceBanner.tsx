import { motion } from "framer-motion";
import provenanceImg from "@/assets/cat-fruits.png";

export function ProvenanceBanner() {
  return (
    <section className="relative py-32 w-full flex items-center justify-center overflow-hidden bg-primary/10">
      <div className="absolute inset-0 z-0">
        <img src={provenanceImg} alt="Indian dry fruits artisan shop" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto space-y-6"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-light text-[#F7F1E6]">
            Crafted with care, rooted in Belgavi
          </h2>
          <p className="text-lg md:text-xl font-light text-white/90">
            Every batch tells the story of the farms and orchards around us
          </p>
          <div className="pt-6">
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-block border-2 border-[#F7F1E6] text-[#F7F1E6] hover:bg-[#F7F1E6] hover:text-primary px-8 py-3 rounded-none text-sm font-medium tracking-wider transition-colors duration-300 uppercase"
            >
              Our Story
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}