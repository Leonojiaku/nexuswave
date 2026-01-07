import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    quote: "Nexuswave transformed our annual conference into a digital masterpiece. The technical execution was flawless.",
    author: "Sarah Jenkins",
    role: "CMO, TechGlobal",
  },
  {
    quote: "Their consulting team identified bottlenecks in our media workflow that we didn't even know existed. Highly recommended.",
    author: "David Chen",
    role: "Director of Operations, MediaCorp",
  },
  {
    quote: "Professional, innovative, and reliable. They truly understand the intersection of technology and storytelling.",
    author: "Amanda Williams",
    role: "Event Director, FutureFoundations",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">What Our Clients Say</h3>
        </div>

        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((t, index) => (
              <CarouselItem key={index}>
                <div className="p-6">
                  <Card className="border-none shadow-none bg-transparent">
                    <CardContent className="flex flex-col items-center text-center p-0">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-8">
                        <Quote size={32} className="fill-current" />
                      </div>
                      <blockquote className="text-xl md:text-2xl font-medium text-gray-800 mb-8 leading-relaxed">
                        "{t.quote}"
                      </blockquote>
                      <div>
                        <cite className="not-italic font-bold text-foreground block text-lg">{t.author}</cite>
                        <span className="text-gray-500 text-sm">{t.role}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
