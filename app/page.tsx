import Navbar from "@/components/navbar"
import HeroBanner from "@/components/hero-banner"
import PromoBanner from "@/components/promo-banner"
import CourseSection from "@/components/course-section"
import CommunityGallery from "@/components/community-gallery"
import PricingSection from "@/components/pricing-section"
import BankDetails from "@/components/bank-details"
import ReviewsSection from "@/components/reviews-section"
import FaqSection from "@/components/faq-section"
import LocationsSection from "@/components/locations-section"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import MobileCta from "@/components/mobile-cta"

export default function Page() {
  return (
    <main>
      <JsonLd />
      <Navbar />
      <HeroBanner />
      <PromoBanner />
      <CourseSection />
      <CommunityGallery />
      <PricingSection />
      <BankDetails />
      <ReviewsSection />
      <FaqSection />
      <LocationsSection />
      <Footer />
      <MobileCta />
    </main>
  )
}
