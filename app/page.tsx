import Navbar from "@/components/navbar"
import HeroBanner from "@/components/hero-banner"
import PromoBanner from "@/components/promo-banner"
import CourseSection from "@/components/course-section"
import CommunityGallery from "@/components/community-gallery"
import LocationsSection from "@/components/locations-section"
import PricingSection from "@/components/pricing-section"
import BankDetails from "@/components/bank-details"
import FaqSection from "@/components/faq-section"
import ReviewsSection from "@/components/reviews-section"
import Footer from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroBanner />
      <PromoBanner />
      <CourseSection />
      <CommunityGallery />
      <LocationsSection />
      <PricingSection />
      <BankDetails />
      <FaqSection />
      <ReviewsSection />
      <Footer />
    </main>
  )
}
