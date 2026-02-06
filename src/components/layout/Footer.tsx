import { Link } from "react-router-dom";
import { GraduationCap, Phone, MapPin, Clock, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="container-width py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold leading-tight">
                  Excellent
                </span>
                <span className="text-xs font-medium text-background/70">
                  Coaching Centre
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-background/70">
              Quality education for a brighter future. Experienced teachers, proven results, and personal attention for every student.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-heading text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-background/70 transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-background/70 transition-colors hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-sm text-background/70 transition-colors hover:text-primary">
                  Our Courses
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-background/70 transition-colors hover:text-primary">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 font-heading text-lg font-semibold">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-background/70">
                  D41, Gautam Marg, Near EasyDay Club & ICICI ATM, Block D, Nirman Nagar, Jaipur - 302019
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href="tel:+918619931514" className="text-sm text-background/70 transition-colors hover:text-primary">
                  086199 31514
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm text-background/70">
                  Open daily until 8:00 PM
                </span>
              </li>
            </ul>
          </div>

          {/* Map Preview */}
          <div>
            <h4 className="mb-4 font-heading text-lg font-semibold">Find Us</h4>
            <div className="overflow-hidden rounded-lg border border-background/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.5!2d75.7833!3d26.8833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sNirman+Nagar%2C+Jaipur!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="120"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-background/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-sm text-background/60">
              © {currentYear} Excellent Coaching Centre. All rights reserved.
            </p>
            <p className="text-sm text-background/60">
              Nirman Nagar, Ranisati Nagar, Jaipur
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
