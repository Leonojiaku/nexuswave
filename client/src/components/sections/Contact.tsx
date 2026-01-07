import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-primary font-semibold tracking-wide uppercase mb-3 text-sm">Get in Touch</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Let's Start a Conversation</h3>
            <p className="text-gray-500 mb-10 text-lg leading-relaxed">
              Ready to elevate your media presence? Fill out the form, and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Email Us</h4>
                  <p className="text-gray-500">contact@nexuswave.com</p>
                  <p className="text-gray-500">support@nexuswave.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Call Us</h4>
                  <p className="text-gray-500">+1 (555) 123-4567</p>
                  <p className="text-gray-500">Mon-Fri, 9am - 6pm EST</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Visit Us</h4>
                  <p className="text-gray-500">123 Innovation Drive</p>
                  <p className="text-gray-500">Tech City, TC 90210</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="shadow-2xl border-gray-100">
            <CardContent className="p-8 md:p-10">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">First Name</label>
                    <Input placeholder="John" className="h-12 bg-gray-50 border-gray-200 focus:bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Last Name</label>
                    <Input placeholder="Doe" className="h-12 bg-gray-50 border-gray-200 focus:bg-white" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <Input type="email" placeholder="john@company.com" className="h-12 bg-gray-50 border-gray-200 focus:bg-white" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Service Interest</label>
                  <select className="flex h-12 w-full items-center justify-between rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="">Select a service...</option>
                    <option value="production">Media Production</option>
                    <option value="events">Event Solutions</option>
                    <option value="consulting">Consulting</option>
                    <option value="marketing">Digital Marketing</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Message</label>
                  <Textarea placeholder="Tell us about your project..." className="min-h-[150px] bg-gray-50 border-gray-200 focus:bg-white resize-none" />
                </div>

                <Button className="w-full h-12 text-lg font-medium shadow-lg hover:shadow-xl transition-all">
                  Send Message <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
