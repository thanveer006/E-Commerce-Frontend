import { motion } from "framer-motion";
import { Sparkles, ShoppingBag, ShieldCheck, Globe } from "lucide-react";
import bgImage from "../assets/why-choose-bg.png";

const reasons = [
  {
    icon: Sparkles,
    label: "Personalized AI",
    value: "99%",
    desc: "Accuracy in recommendations"
  },
  {
    icon: ShoppingBag,
    label: "Global Brands",
    value: "500+",
    desc: "Premium partner brands"
  },
  {
    icon: Globe,
    label: "Fast Shipping",
    value: "24h",
    desc: "Average dispatch time"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="relative rounded-[2.5rem] md:rounded-[4rem] overflow-hidden mb-16 h-[500px] md:h-[600px]">
      {}
      <div className="absolute inset-0">
        <img
          src={bgImage}
          alt="Why Choose Us"
          className="w-full h-full object-cover"
        />
        {}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="relative h-full flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-2xl w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-xs font-bold uppercase tracking-widest mb-6 border border-white/20">
              <Sparkles size={14} className="text-amber-400" />
              The AI Edge
            </span>

            <h2 className="text-4xl md:text-7xl font-black text-white leading-[1.1] mb-6">
              Why Shop With <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">MERCHMIND?</span>
            </h2>

            <p className="text-base md:text-xl text-white/70 font-medium mb-12 leading-relaxed">
              We've reinvented the e-commerce experience using advanced neural networks to find you the perfect products at the best prices.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reasons.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="text-3xl md:text-4xl font-black text-white flex items-baseline gap-1">
                    {item.value}
                    <span className="text-sm font-bold text-violet-400 uppercase tracking-tighter">
                      {item.label === "Fast Shipping" ? "hrs" : ""}
                    </span>
                  </div>
                  <div className="h-1 w-12 bg-violet-500/50 rounded-full" />
                  <p className="text-xs md:text-sm font-bold text-white/90 uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-[10px] md:text-xs text-white/50 leading-snug">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
