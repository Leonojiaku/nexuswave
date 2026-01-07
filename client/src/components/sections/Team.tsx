import { motion } from "framer-motion";
import { Linkedin, Mail, Twitter } from "lucide-react";
import member1 from "@assets/stock_images/professional_headsho_af90b3ab.jpg";
import member2 from "@assets/stock_images/professional_headsho_c25b99f7.jpg";
import member3 from "@assets/stock_images/professional_headsho_f4f4ec7a.jpg";

const team = [
  {
    name: "Alex Rivera",
    title: "Chief Executive Officer",
    image: member1,
    bio: "Visionary leader with 15+ years in media technology and strategic consulting.",
  },
  {
    name: "Sarah Chen",
    title: "Head of Media Production",
    image: member2,
    bio: "Award-winning producer specializing in corporate storytelling and digital content.",
  },
  {
    name: "Marcus Thorne",
    title: "Technical Solutions Director",
    image: member3,
    bio: "Expert in AV infrastructure and large-scale event technical management.",
  },
];

import groupPhoto from "@assets/stock_images/diverse_group_of_pro_7c15d294.jpg";

export function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">Our Team</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">The Experts Behind Nexuswave</h3>
          <p className="text-gray-500">
            A diverse group of industry veterans dedicated to your success.
          </p>
        </div>

        {/* Group Photo Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 rounded-3xl overflow-hidden shadow-2xl relative group"
        >
          <img 
            src={groupPhoto} 
            alt="Nexuswave Team Group" 
            className="w-full h-auto max-h-[600px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-8 md:p-12">
            <div className="text-white">
              <h4 className="text-2xl md:text-4xl font-bold mb-2">United by Excellence</h4>
              <p className="text-white/90 max-w-xl">Our collective expertise across media, tech, and events is what sets Nexuswave apart.</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/5] shadow-lg">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-colors">
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-colors">
                    <Twitter size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-colors">
                    <Mail size={20} />
                  </a>
                </div>
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-xl font-bold text-foreground mb-1">{member.name}</h4>
                <p className="text-primary font-medium text-sm mb-3">{member.title}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
