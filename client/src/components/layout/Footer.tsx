import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#0A1B3D] text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/">
              <a className="text-2xl font-bold font-sans text-white mb-6 block">
                Nexus<span className="text-secondary">wave</span>
              </a>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">
              Connecting Media, Technology & Impact. We deliver professional media solutions and strategic consulting for forward-thinking organizations.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-secondary transition-colors">Media Production</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Event Solutions</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Consulting</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Digital Marketing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#about" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#projects" className="hover:text-secondary transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-secondary transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li>contact@nexuswave.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Innovation Drive<br />Tech City, TC 90210</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Nexuswave Media & Consulting. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
