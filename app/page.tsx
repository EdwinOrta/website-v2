import Navbar from "@/components/navbar"
import HeroBanner from "@/components/hero-banner"
import PromoBanner from "@/components/promo-banner"
import CourseSection from "@/components/course-section"
import HowItWorks from "@/components/how-it-works"
import CommunityGallery from "@/components/community-gallery"
import ReviewsSection from "@/components/reviews-section"
import PricingSection from "@/components/pricing-section"
import BankDetails from "@/components/bank-details"
import LocationsSection from "@/components/locations-section"
import FaqSection from "@/components/faq-section"
import FinalCta from "@/components/final-cta"
import Footer from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroBanner />
      <PromoBanner />
      <CourseSection />
      <HowItWorks />
      <CommunityGallery />
      <PricingSection />
      <BankDetails />
      <LocationsSection />
      <ReviewsSection />
      <FaqSection />
      <FinalCta />
      <Footer />
    </main>
  )
}