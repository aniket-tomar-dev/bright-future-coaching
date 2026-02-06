import { Phone, MessageCircle } from "lucide-react";

const CTASection = () => {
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
    <section className="relative overflow-hidden bg-primary py-16 md:py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-4 -top-4 h-72 w-72 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute -bottom-4 -right-4 h-72 w-72 rounded-full bg-primary-foreground blur-3xl" />
      </div>

      <div className="container-width relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to Start Your Journey?
          </h2>
          <p className="mb-8 text-lg text-primary-foreground/80">
            Join hundreds of successful students at Excellent Coaching Centre.
            Contact us today for admission inquiries.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button
              onClick={handleCall}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-foreground px-6 py-3 text-base font-semibold text-primary transition-all duration-300 hover:bg-primary-foreground/90"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </button>
            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-primary-foreground bg-transparent px-6 py-3 text-base font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary-foreground/10"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
