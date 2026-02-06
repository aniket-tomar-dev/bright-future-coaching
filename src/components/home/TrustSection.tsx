import { Users, Target, ClipboardCheck, Trophy } from "lucide-react";

const trustFeatures = [
  {
    icon: Users,
    title: "Experienced Faculty",
    description:
      "Learn from teachers with years of experience and proven track records in student success.",
  },
  {
    icon: Target,
    title: "Small Batch Sizes",
    description:
      "Individual attention for every student with limited batch sizes for better learning outcomes.",
  },
  {
    icon: ClipboardCheck,
    title: "Regular Tests & Feedback",
    description:
      "Continuous assessment and personalized feedback to track and improve student performance.",
  },
  {
    icon: Trophy,
    title: "Excellent Results",
    description:
      "Consistently producing top performers with outstanding academic achievements.",
  },
];

const TrustSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-width">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Why Choose Us
          </span>
          <h2 className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
            Why Choose Excellent Coaching Centre?
          </h2>
          <p className="text-lg text-muted-foreground">
            We're committed to providing the best educational experience for every student.
          </p>
        </div>

        {/* Trust Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className="card-hover group rounded-xl border border-border bg-card p-6 shadow-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
