import { Phone, MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-classroom.jpg";

const HeroSection = () => {
  const handleCall = () => {
    window.location.href = "tel:+918619931514";
  };

  const handleWhatsApp = () => {
    const phoneNumber = "918619931514";
    const message = encodeURIComponent(
      "Hello, I would like to know more about your coaching classes."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Students learning in classroom"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/80 to-foreground/60" />
      </div>

      {/* Content */}
      <div className="container-width relative z-10 py-20 md:py-28 lg:py-36">
        <div className="max-w-2xl animate-slide-up">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-sm font-medium text-primary-foreground">
              Trusted by 500+ Students
            </span>
          </div>

          {/* Headline */}
          <h1 className="mb-6 font-heading text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl">
            Quality Education for a{" "}
            <span className="text-primary">Brighter Future</span>
          </h1>

          {/* Subheading */}
          <p className="mb-8 text-lg leading-relaxed text-primary-foreground/80 md:text-xl">
            Experienced teachers. Proven results. Personal attention. Join Jaipur's
            most trusted coaching centre for academic excellence.
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <button onClick={handleCall} className="btn-hero-primary">
              <Phone className="h-5 w-5" />
              Call Now
            </button>
            <button onClick={handleWhatsApp} className="btn-hero-secondary">
              <MessageCircle className="h-5 w-5" />
              Enquire on WhatsApp
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-primary-foreground/20 pt-6">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-background bg-primary/80"
                  />
                ))}
              </div>
              <span className="text-sm text-primary-foreground/70">
                500+ Happy Students
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 star-rating"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-primary-foreground/70">
                5.0 Google Rating
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
