import { motion } from "framer-motion";
import { Camera, Mic2, Monitor, Settings, Zap, Users } from "lucide-react";
import equipment1 from "@assets/stock_images/professional_video_c_153ef226.jpg";
import equipment2 from "@assets/stock_images/digital_audio_mixing_3f75292d.jpg";
import equipment3 from "@assets/stock_images/close_up_of_professi_d4a2b1b2.jpg";

const tools = [
  {
    icon: Camera,
    title: "Cinematic Cameras",
    description: "4K/8K broadcast-grade camera systems for crystal clear production.",
    image: equipment1
  },
  {
    icon: Mic2,
    title: "Premium Audio",
    description: "High-fidelity sound capture and digital mixing consoles for pristine audio.",
    image: equipment2
  },
  {
    icon: Settings,
    title: "Technical Control",
    description: "Advanced signal processing and live switching capabilities.",
    image: equipment3
  }
];

export function Equipment() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">Our Arsenal</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">World-Class Equipment</h3>
          <p className="text-gray-500">
            We invest in the latest technology to ensure your project meets the highest industry standards.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 group"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={tool.image} 
                  alt={tool.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-primary">
                    <tool.icon size={20} />
                  </div>
                  <h4 className="text-lg font-bold text-foreground">{tool.title}</h4>
                </div>
                <p className="text-gray-500 text-sm">{tool.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
