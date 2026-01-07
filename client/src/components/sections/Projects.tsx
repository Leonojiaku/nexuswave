import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import projectEvent from "@assets/stock_images/corporate_event_prod_9cd02aec.jpg";
import projectStudio from "@assets/stock_images/professional_tv_news_1b1e4774.jpg";
import projectMarketing from "@assets/stock_images/digital_marketing_an_893dc7de.jpg";
import heroBg from "@assets/generated_images/abstract_blue_futuristic_digital_wave_background.png"; // Reusing for variety if needed

const projects = [
  {
    title: "Global Tech Summit 2025",
    category: "Event Production",
    image: projectEvent,
  },
  {
    title: "City News Studio Revamp",
    category: "Studio Setup",
    image: projectStudio,
  },
  {
    title: "FinTech Data Strategy",
    category: "Digital Marketing",
    image: projectMarketing,
  },
  {
    title: "EcoFuture Brand Launch",
    category: "Media Strategy",
    image: heroBg,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">Featured Work</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground">Our Latest Projects</h3>
          </div>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {projects.map((project, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-60 group-hover:opacity-80 transition-opacity" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-secondary font-bold text-sm mb-1 uppercase tracking-wider">{project.category}</span>
                    <h4 className="text-white text-2xl font-bold">{project.title}</h4>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2 mt-8">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
