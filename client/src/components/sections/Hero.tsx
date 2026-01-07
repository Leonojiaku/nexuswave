import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_blue_futuristic_digital_wave_background.png";

export function Hero() {
  return (
    <section className="relative w-full min-h-[85vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden bg-background pt-20 md:pt-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-600/80 z-10 mix-blend-multiply" />
        <img
          src={heroBg}
          alt="Nexuswave Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/30 z-10" />
      </div>

      <div className="container relative z-20 px-4 mx-auto text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-[1.1] tracking-tight">
            Connecting Media, <br className="hidden sm:block" />
            <span className="text-secondary">Technology</span> & Impact
          </h1>
          <p className="text-base md:text-xl text-gray-200 mb-6 md:mb-8 max-w-2xl leading-relaxed mx-auto md:mx-0">
            We deliver professional media production, innovative event solutions, and strategic consulting to elevate your brand and message.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
            <Button size="lg" className="w-full sm:w-auto text-base md:text-lg px-8 py-5 md:py-6 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-blue-900/20">
              Our Services
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base md:text-lg px-8 py-5 md:py-6 rounded-full bg-transparent border-white text-white hover:bg-white/10">
              Contact Us <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 hidden sm:block"
      >
        <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-white to-transparent mx-auto" />
      </motion.div>
    </section>
  );
}
