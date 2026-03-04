import { Truck, ShieldCheck, Zap, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Truck,
    title: "Fast Shipping",
    desc: "Delivery in 24-48 hours",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    desc: "100% safe transactions",
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    icon: Zap,
    title: "AI Powered",
    desc: "Smart recommendations",
    color: "bg-amber-50 text-amber-600"
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    desc: "7-day lookup period",
    color: "bg-rose-50 text-rose-600"
  }
];

export default function TrustBadges() {
  return (
    <section className="mb-16">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-3 md:gap-4 p-4 md:p-6 bg-white border rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`p-3 rounded-xl ${feature.color}`}>
              <feature.icon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm md:text-base">
                {feature.title}
              </h4>
              <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                {feature.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
