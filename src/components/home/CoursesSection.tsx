import { Link } from "react-router-dom";
import { BookOpen, Calculator, FlaskConical, PenTool, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const courses = [
  {
    icon: BookOpen,
    title: "Foundation Classes",
    target: "Classes 6-10",
    description:
      "Build strong fundamentals in all subjects with our comprehensive foundation program designed for school students.",
    features: ["All Subjects", "NCERT Based", "Board Exam Focus"],
  },
  {
    icon: Calculator,
    title: "Mathematics Coaching",
    target: "All Classes",
    description:
      "Master mathematics with conceptual clarity, problem-solving techniques, and regular practice sessions.",
    features: ["Concept Clarity", "Practice Problems", "Doubt Sessions"],
  },
  {
    icon: FlaskConical,
    title: "Science Coaching",
    target: "Classes 8-12",
    description:
      "Excel in Physics, Chemistry, and Biology with our expert faculty and practical-oriented approach.",
    features: ["Physics", "Chemistry", "Biology"],
  },
  {
    icon: PenTool,
    title: "Exam Preparation",
    target: "Competitive Exams",
    description:
      "Focused preparation for competitive exams with mock tests, study materials, and expert guidance.",
    features: ["Mock Tests", "Study Material", "Time Management"],
  },
];

const CoursesSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-width">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Our Programs
          </span>
          <h2 className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
            Courses We Offer
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive coaching programs designed to help students excel in their academic journey.
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {courses.map((course, index) => (
            <div
              key={course.title}
              className="card-hover group rounded-xl border border-border bg-card p-6 shadow-sm md:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <course.icon className="h-7 w-7" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="mb-2 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    {course.target}
                  </div>
                  <h3 className="mb-2 font-heading text-xl font-semibold text-foreground">
                    {course.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {course.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {course.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link to="/courses">
            <Button variant="outline" className="gap-2">
              View All Courses
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
