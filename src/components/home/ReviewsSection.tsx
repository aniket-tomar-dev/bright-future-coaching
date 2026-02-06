import { Star, ExternalLink } from "lucide-react";

const reviews = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Excellent coaching centre! My son's marks improved significantly after joining. The teachers are very supportive and give personal attention.",
    date: "2 months ago",
  },
  {
    name: "Rajesh Kumar",
    rating: 5,
    text: "Best coaching in Nirman Nagar. Small batch sizes ensure proper attention. Very happy with the results.",
    date: "1 month ago",
  },
  {
    name: "Sunita Agarwal",
    rating: 5,
    text: "My daughter cleared her board exams with flying colors. Thank you Excellent Coaching Centre for the wonderful guidance!",
    date: "3 months ago",
  },
];

const ReviewsSection = () => {
  const googleMapsUrl = "https://www.google.com/maps/place/Nirman+Nagar,+Jaipur";

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-width">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Testimonials
          </span>
          <h2 className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
            What Parents & Students Say
          </h2>
          
          {/* Google Rating Badge */}
          <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-card px-6 py-3 shadow-md">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="h-5 w-5 star-rating"
                  fill="currentColor"
                />
              ))}
            </div>
            <span className="font-heading text-xl font-bold text-foreground">5.0</span>
            <span className="text-sm text-muted-foreground">(67 Google Reviews)</span>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="card-hover rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              {/* Stars */}
              <div className="mb-4 flex">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 star-rating"
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                "{review.text}"
              </p>

              {/* Reviewer */}
              <div className="flex items-center justify-between border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-heading font-semibold text-primary">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View on Google CTA */}
        <div className="mt-10 text-center">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            View all reviews on Google
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
