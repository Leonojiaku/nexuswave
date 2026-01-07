import { motion } from "framer-motion";
import { Search, PenTool, Rocket, HeadphonesIcon } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover",
    description: "We start by understanding your goals, audience, and unique challenges.",
  },
  {
    icon: PenTool,
    title: "Design",
    description: "Our experts craft a tailored strategy and technical roadmap for your project.",
  },
  {
    icon: Rocket,
    title: "Deliver",
    description: "We execute with precision, leveraging top-tier technology and production quality.",
  },
  {
    icon: HeadphonesIcon,
    title: "Support",
    description: "Post-project analysis and ongoing support to ensure lasting impact.",
  },
];

export function Process() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">Our Process</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How We Work</h3>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="relative bg-white md:bg-transparent p-6 md:p-0 rounded-xl md:rounded-none shadow-sm md:shadow-none border md:border-none border-gray-100"
            >
              <div className="w-24 h-24 mx-auto bg-white rounded-full border-4 border-gray-50 flex items-center justify-center mb-6 shadow-sm z-10 relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <step.icon size={32} />
                </div>
                <div className="absolute top-0 right-0 w-6 h-6 bg-secondary rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                  {index + 1}
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-xl font-bold text-foreground mb-3">{step.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
