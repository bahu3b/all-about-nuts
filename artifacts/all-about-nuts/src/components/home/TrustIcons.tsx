import { motion } from "framer-motion";
import { Zap, Leaf, Heart, ShieldCheck, MapPin, PackageCheck } from "lucide-react";

const icons = [
  { icon: Zap, label: "Source of Protein" },
  { icon: Leaf, label: "Dietary Fibre" },
  { icon: Heart, label: "Zero Cholesterol" },
  { icon: ShieldCheck, label: "No Preservatives" },
  { icon: MapPin, label: "Sourced Locally" },
  { icon: PackageCheck, label: "Freshly Packed" },
];

export function TrustIcons() {
  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {icons.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col items-center justify-center text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-sm text-primary">
                <item.icon className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-medium text-foreground">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}