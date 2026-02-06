import Layout from "@/components/layout/Layout";
import { Target, Users, Award, BookOpen, Heart, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in everything we do, from teaching methods to student outcomes.",
  },
  {
    icon: Heart,
    title: "Care",
    description: "Every student matters. We provide personalized attention and genuine care for their growth.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We continuously update our teaching methods to provide the best learning experience.",
  },
];

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "500+", label: "Happy Students" },
  { value: "5.0", label: "Google Rating" },
  { value: "95%", label: "Success Rate" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container-width">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              About Excellent Coaching Centre
            </h1>
            <p className="text-lg text-primary-foreground/80 md:text-xl">
              Dedicated to providing quality education and nurturing young minds for a brighter future.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-background">
        <div className="container-width">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
                Our Mission
              </span>
              <h2 className="mb-6 font-heading text-3xl font-bold text-foreground md:text-4xl">
                Empowering Students to Achieve Their Dreams
              </h2>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                At Excellent Coaching Centre, we believe that every student has the potential to succeed. 
                Our mission is to provide quality education that goes beyond textbooks, focusing on 
                conceptual understanding, critical thinking, and overall personality development.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Founded with a vision to make quality education accessible to all students in Jaipur, 
                we have been serving the community for over a decade. Our experienced faculty, 
                proven teaching methodology, and student-centric approach have helped hundreds of 
                students achieve academic excellence.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
                >
                  <div className="mb-2 font-heading text-4xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-width">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
              Our Approach
            </span>
            <h2 className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
              Teaching Methodology
            </h2>
            <p className="text-lg text-muted-foreground">
              Our unique teaching approach ensures every student understands concepts deeply.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                Conceptual Learning
              </h3>
              <p className="text-sm text-muted-foreground">
                We focus on building strong conceptual foundations rather than rote learning, 
                ensuring long-term retention and understanding.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                Personal Attention
              </h3>
              <p className="text-sm text-muted-foreground">
                Small batch sizes allow our teachers to give individual attention to each student, 
                addressing their unique learning needs.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                Regular Assessment
              </h3>
              <p className="text-sm text-muted-foreground">
                Continuous tests and evaluations help track progress, identify weak areas, 
                and provide targeted improvement strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-background">
        <div className="container-width">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
              What Drives Us
            </span>
            <h2 className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
              Our Core Values
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2 font-heading text-xl font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent-Friendly Note */}
      <section className="section-padding bg-accent/10">
        <div className="container-width">
          <div className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-8 text-center shadow-sm md:p-12">
            <h2 className="mb-4 font-heading text-2xl font-bold text-foreground md:text-3xl">
              A Message to Parents
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              We understand that choosing the right coaching centre for your child is an important decision. 
              At Excellent Coaching Centre, we treat every student like our own. We maintain regular 
              communication with parents about their child's progress and work together to ensure 
              their success.
            </p>
            <p className="text-lg font-medium text-primary">
              Your child's success is our success.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
