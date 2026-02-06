import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Local Business Schema for SEO
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Excellent Coaching Centre",
  description: "Professional Education & Coaching Institute in Jaipur offering quality education for students.",
  url: "https://excellentcoachingcentre.com",
  telephone: "+91-86199-31514",
  address: {
    "@type": "PostalAddress",
    streetAddress: "D41, Gautam Marg, Near EasyDay Club & ICICI ATM, Block D, Nirman Nagar",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302019",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 26.8833,
    longitude: 75.7833,
  },
  openingHours: "Mo-Su 09:00-20:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "67",
  },
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Helmet>
          <title>Excellent Coaching Centre | Quality Education in Jaipur</title>
          <meta
            name="description"
            content="Excellent Coaching Centre - Jaipur's trusted coaching institute offering quality education with experienced faculty, small batches, and proven results. Classes 6-12, all subjects."
          />
          <meta
            name="keywords"
            content="coaching centre jaipur, tuition classes nirman nagar, best coaching jaipur, maths coaching, science coaching, board exam preparation"
          />
          <meta name="robots" content="index, follow" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="canonical" href="https://excellentcoachingcentre.com" />
          <script type="application/ld+json">
            {JSON.stringify(localBusinessSchema)}
          </script>
        </Helmet>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
