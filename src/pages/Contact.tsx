import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { MapPin, Phone, Clock, MessageCircle, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      // Using Web3Forms for form submission
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setIsSubmitted(true);
        toast({
          title: "Message Sent!",
          description: "We'll get back to you as soon as possible.",
        });
        form.reset();
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try calling us instead.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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

  const handleGetDirections = () => {
    window.open(
      "https://www.google.com/maps/dir//D41,+Gautam+Marg,+Near+EasyDay+Club+%26+ICICI+ATM,+Block+D,+Nirman+Nagar,+Ranisati+Nagar,+Jaipur,+Rajasthan+302019",
      "_blank"
    );
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container-width">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              Contact Us
            </h1>
            <p className="text-lg text-primary-foreground/80 md:text-xl">
              Have questions? We're here to help. Reach out to us through any of the channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="relative -mt-8 pb-16">
        <div className="container-width">
          <div className="grid gap-4 sm:grid-cols-3">
            <button
              onClick={handleCall}
              className="card-hover flex items-center gap-4 rounded-xl border border-border bg-card p-6 text-left shadow-lg transition-all hover:border-primary"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground">Call Us</p>
                <p className="text-sm text-primary">086199 31514</p>
              </div>
            </button>

            <button
              onClick={handleWhatsApp}
              className="card-hover flex items-center gap-4 rounded-xl border border-border bg-card p-6 text-left shadow-lg transition-all hover:border-accent"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground">WhatsApp</p>
                <p className="text-sm text-accent">Quick Response</p>
              </div>
            </button>

            <button
              onClick={handleGetDirections}
              className="card-hover flex items-center gap-4 rounded-xl border border-border bg-card p-6 text-left shadow-lg transition-all hover:border-primary"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground">Get Directions</p>
                <p className="text-sm text-muted-foreground">Nirman Nagar, Jaipur</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-secondary/30">
        <div className="container-width">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
              <h2 className="mb-2 font-heading text-2xl font-bold text-foreground">
                Send Us a Message
              </h2>
              <p className="mb-6 text-muted-foreground">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              {isSubmitted ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <CheckCircle className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="mb-2 font-heading text-xl font-semibold text-foreground">
                    Message Sent Successfully!
                  </h3>
                  <p className="mb-6 text-muted-foreground">
                    Thank you for contacting us. We'll get back to you shortly.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Web3Forms requires an access key - users should replace this with their own */}
                  <input
                    type="hidden"
                    name="access_key"
                    value="YOUR_WEB3FORMS_ACCESS_KEY"
                  />
                  <input
                    type="hidden"
                    name="subject"
                    value="New Enquiry from Excellent Coaching Centre Website"
                  />

                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Student / Parent Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your requirements, the class/subject you're interested in..."
                      rows={4}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gap-2 bg-primary font-semibold shadow-primary hover:bg-primary/90"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-8">
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
                <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
                  Visit Our Centre
                </h2>

                <div className="space-y-6">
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

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Opening Hours</p>
                      <p className="text-sm text-muted-foreground">
                        Monday - Sunday: Open until 8:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="overflow-hidden rounded-xl border border-border shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.8892!2d75.7833!3d26.8833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db5fbb67f4d25%3A0x0!2sNirman+Nagar%2C+Jaipur%2C+Rajasthan!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Excellent Coaching Centre Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
