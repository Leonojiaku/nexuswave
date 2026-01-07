import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "Projects Delivered", value: "500+" },
  { label: "Clients Served", value: "120+" },
  { label: "Years Experience", value: "15+" },
  { label: "Industry Awards", value: "24" },
];

export function TrustIndicators() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-8 md:py-16 bg-white relative z-20 -mt-12 md:-mt-20 container mx-auto px-4">
      <div className="bg-white rounded-xl md:rounded-2xl shadow-xl border border-gray-100 p-6 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="text-center p-2"
          >
            <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-primary mb-1 md:mb-2 font-sans">{stat.value}</div>
            <div className="text-[10px] sm:text-xs md:text-base text-gray-500 font-medium uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
