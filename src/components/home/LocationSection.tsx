import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const LocationSection = () => {
  const googleMapsUrl =
    "https://www.google.com/maps/dir//D41,+Gautam+Marg,+Near+EasyDay+Club+%26+ICICI+ATM,+Block+D,+Nirman+Nagar,+Ranisati+Nagar,+Jaipur,+Rajasthan+302019";

  const handleGetDirections = () => {
    window.open(googleMapsUrl, "_blank");
  };

  return (
    <section className="section-padding bg-background">
      <div className="container-width">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Visit Us
          </span>
          <h2 className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
            Our Location
          </h2>
          <p className="text-lg text-muted-foreground">
            Conveniently located in Nirman Nagar, Jaipur. Easy to reach by
            public transport.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Map */}
          <div className="overflow-hidden rounded-xl border border-border shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14234.183472798351!2d75.73104685541988!3d26.886165899999988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db57664131ddb%3A0xa889fe4787909c30!2sExcellent%20Coaching%20Centre!5e0!3m2!1sen!2sin!4v1770414860172!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Excellent Coaching Centre Location"
            />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
              <h3 className="mb-6 font-heading text-2xl font-bold text-foreground">
                Excellent Coaching Centre
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Address</p>
                    <p className="text-sm text-muted-foreground">
                      D41, Gautam Marg, Near EasyDay Club & ICICI ATM,
                      <br />
                      Block D, Nirman Nagar, Ranisati Nagar,
                      <br />
                      Jaipur, Rajasthan – 302019
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <a
                      href="tel:+918619931514"
                      className="text-sm text-primary hover:underline"
                    >
                      086199 31514
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Opening Hours</p>
                    <p className="text-sm text-muted-foreground">
                      Open daily – Closes at 8:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Get Directions Button */}
              <Button
                onClick={handleGetDirections}
                className="mt-8 w-full gap-2 bg-primary font-semibold shadow-primary hover:bg-primary/90"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
