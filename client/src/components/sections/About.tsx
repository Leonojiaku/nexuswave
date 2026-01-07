import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import aboutImg from "@assets/generated_images/modern_corporate_team_meeting.png";

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-secondary/10 rounded-2xl -z-10 transform -rotate-2" />
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={aboutImg}
                alt="Nexuswave Team"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg max-w-xs border border-gray-100 hidden md:block">
              <p className="font-bold text-primary text-lg mb-1">Our Vision</p>
              <p className="text-sm text-gray-600">To be the global catalyst for impactful media and technology integration.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-semibold tracking-wide uppercase mb-4 text-sm">About Nexuswave</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              Bridging the gap between <span className="text-primary">Vision</span> and <span className="text-secondary">Reality</span>
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At Nexuswave, we combine creative storytelling with cutting-edge technology. Whether it's a large-scale corporate event, a digital transformation strategy, or a high-end media production, we bring your vision to life with precision and passion.
            </p>
            <div className="space-y-4 mb-8">
              {[
                "Strategic Consulting & Advisory",
                "End-to-End Media Production",
                "Innovative Event Technology",
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <CheckCircle className="text-secondary w-5 h-5 flex-shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
            <Button size="lg" className="rounded-full px-8">More About Us</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
