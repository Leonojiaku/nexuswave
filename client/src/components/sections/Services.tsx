import { motion } from "framer-motion";
import { 
  Video, 
  Mic2, 
  TrendingUp, 
  Monitor, 
  Globe, 
  BarChart3, 
  ArrowRight 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    icon: Video,
    title: "Media Production",
    description: "High-end video production, editing, and content creation for corporate storytelling.",
  },
  {
    icon: Mic2,
    title: "Event & Technical Solutions",
    description: "Comprehensive AV setups, stage design, and technical management for events.",
  },
  {
    icon: TrendingUp,
    title: "Consulting & Strategy",
    description: "Expert advice on media infrastructure, workflow optimization, and digital transformation.",
  },
  {
    icon: Monitor,
    title: "Studio Setup & Training",
    description: "Design and installation of professional broadcast studios and team training.",
  },
  {
    icon: Globe,
    title: "Digital Marketing",
    description: "Strategic digital campaigns to amplify your brand's reach and engagement.",
  },
  {
    icon: BarChart3,
    title: "Media Monitoring",
    description: "Real-time analysis and reporting of media presence and brand sentiment.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Comprehensive Media Solutions</h3>
          <p className="text-gray-500">
            We offer a diverse range of services designed to meet the evolving needs of modern businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border-gray-100 hover:shadow-xl transition-all duration-300 group bg-gray-50/50 hover:bg-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                    <service.icon size={28} />
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-500 mb-6 leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <a href="#" className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-secondary transition-colors">
                    Learn more <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
