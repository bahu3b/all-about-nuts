import { motion } from "framer-motion";
import { MapPin, Phone, ArrowRight } from "lucide-react";
import storeImg from "@assets/Test_SS_06_1783928001071.png";

export function StoreLocator() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">Find Us in Belgavi</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-ring mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground text-lg">All About Nuts</p>
                  <p className="text-muted-foreground mt-1">Mangalwar Peth, Tilakwadi<br/>Belgavi, Karnataka</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-ring mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground text-lg">Call for Orders & Enquiries</p>
                  <a href="tel:9547927111" className="text-primary hover:text-ring transition-colors font-semibold text-xl mt-1 block">
                    +91 9547 927 111
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a 
                href="https://maps.google.com/?q=Mangalwar+Peth,+Tilakwadi,+Belgavi,+Karnataka" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-ring hover:bg-[#A04A2A] text-white px-6 py-3 rounded-none font-medium transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>Get Directions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden shadow-lg border border-border/40"
          >
            <div className="aspect-[4/3] w-full bg-muted">
              <img src={storeImg} alt="Store interior" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}