import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Calculator,
  FlaskConical,
  PenTool,
  Brain,
  GraduationCap,
  CheckCircle,
  Phone,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const courses = [
  {
    icon: BookOpen,
    title: "Foundation Classes",
    target: "Classes 6-10",
    description:
      "Build strong fundamentals in all subjects with our comprehensive foundation program designed for school students. We cover all NCERT subjects with focus on board exam preparation.",
    features: [
      "Complete NCERT syllabus coverage",
      "All subjects included",
      "Regular homework and assignments",
      "Board exam preparation",
      "Quarterly parent-teacher meetings",
      "Study material provided",
    ],
  },
  {
    icon: Calculator,
    title: "Mathematics Coaching",
    target: "Classes 6-12",
    description:
      "Master mathematics with conceptual clarity, problem-solving techniques, and regular practice sessions. Our math program builds confidence and eliminates fear of the subject.",
    features: [
      "Concept-based teaching",
      "Problem-solving techniques",
      "Regular practice worksheets",
      "Special doubt clearing sessions",
      "Competitive exam preparation",
      "Speed math techniques",
    ],
  },
  {
    icon: FlaskConical,
    title: "Science Coaching",
    target: "Classes 8-12",
    description:
      "Excel in Physics, Chemistry, and Biology with our expert faculty and practical-oriented approach. We make science interesting and easy to understand.",
    features: [
      "Physics, Chemistry, Biology",
      "Concept visualization",
      "Diagram-based learning",
      "Practical approach",
      "Lab activity support",
      "Numerical problem solving",
    ],
  },
  {
    icon: PenTool,
    title: "English & Hindi",
    target: "All Classes",
    description:
      "Improve language skills with comprehensive grammar, writing, and communication training. Build confidence in both written and spoken language.",
    features: [
      "Grammar fundamentals",
      "Essay and letter writing",
      "Reading comprehension",
      "Speaking practice",
      "Literature analysis",
      "Creative writing",
    ],
  },
  {
    icon: Brain,
    title: "Social Science",
    target: "Classes 6-10",
    description:
      "Make History, Geography, Civics, and Economics easy to understand with our engaging teaching methods and memory techniques.",
    features: [
      "History, Geography, Civics, Economics",
      "Map work practice",
      "Timeline-based learning",
      "Current affairs connection",
      "Answer writing skills",
      "Quick revision notes",
    ],
  },
  {
    icon: GraduationCap,
    title: "Exam Preparation",
    target: "Board & Competitive",
    description:
      "Focused preparation for board exams and competitive entrance tests with mock tests, study materials, and expert guidance.",
    features: [
      "Board exam strategies",
      "Previous year papers",
      "Mock test series",
      "Time management training",
      "Exam stress handling",
      "Last-minute revision",
    ],
  },
];

const Courses = () => {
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
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container-width">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
              Our Courses
            </h1>
            <p className="text-lg text-primary-foreground/80 md:text-xl">
              Comprehensive coaching programs designed to help students excel in their academic journey.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="section-padding bg-background">
        <div className="container-width">
          <div className="grid gap-8 lg:grid-cols-2">
            {courses.map((course) => (
              <div
                key={course.title}
                className="card-hover rounded-xl border border-border bg-card p-6 shadow-sm md:p-8"
              >
                {/* Header */}
                <div className="mb-6 flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <course.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="mb-1 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {course.target}
                    </div>
                    <h2 className="font-heading text-2xl font-bold text-foreground">
                      {course.title}
                    </h2>
                  </div>
                </div>

                {/* Description */}
                <p className="mb-6 text-muted-foreground">{course.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <h3 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
                    What's Included
                  </h3>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 shrink-0 text-accent" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                  <Button
                    onClick={handleCall}
                    size="sm"
                    className="gap-2 bg-primary font-semibold hover:bg-primary/90"
                  >
                    <Phone className="h-4 w-4" />
                    Enquire Now
                  </Button>
                  <Button
                    onClick={handleWhatsApp}
                    size="sm"
                    variant="outline"
                    className="gap-2 font-semibold"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary/30 py-16">
        <div className="container-width">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 font-heading text-2xl font-bold text-foreground md:text-3xl">
              Not Sure Which Course Is Right for You?
            </h2>
            <p className="mb-8 text-muted-foreground">
              Our counselors are here to help you choose the best program based on your child's 
              needs and goals. Get a free consultation today.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                onClick={handleCall}
                className="gap-2 bg-primary font-semibold shadow-primary hover:bg-primary/90"
              >
                <Phone className="h-4 w-4" />
                Call for Free Consultation
              </Button>
              <Link to="/contact">
                <Button variant="outline" className="w-full gap-2 font-semibold sm:w-auto">
                  Visit Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Courses;
