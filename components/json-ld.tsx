import { BRANCHES } from "@/lib/branches"
import { faqs } from "@/lib/faqs"

const SITE_URL = "https://somoscandelaypicapica.mx"
const NAME = "Somos Candela y Pica Pica"
const PHONE = "+52 55 7938 8566"
const SAME_AS = [
  "https://www.instagram.com/somoscandelaypicapica/",
  "https://www.facebook.com/Somoscandelaypicapica/",
  "https://www.tiktok.com/@somoscandelaypica",
  "https://www.youtube.com/channel/UCnqHGjnmi1YHS5E8srNYI0A",
]

const DAYS: Record<string, string[]> = {
  "Lunes y miércoles": ["Monday", "Wednesday"],
  "Martes y jueves": ["Tuesday", "Thursday"],
  "Sábados": ["Saturday"],
  "Domingos": ["Sunday"],
}

// "8:00 – 9:30 PM" / "11:00 AM – 12:30 PM" -> ["20:00", "21:30"]
function parseRange(time: string): [string, string] {
  const [a, b] = time.split("–").map((t) => t.trim())
  const suffix = b.match(/AM|PM/)![0]
  const to24 = (t: string, fallback: string) => {
    const [, h, m, ap] = t.match(/(\d+):(\d+)\s*(AM|PM)?/)!
    const period = ap ?? fallback
    let hh = parseInt(h, 10) % 12
    if (period === "PM") hh += 12
    return `${String(hh).padStart(2, "0")}:${m}`
  }
  return [to24(a, suffix), to24(b, suffix)]
}

const graph = [
  {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: NAME,
    inLanguage: "es-MX",
    publisher: { "@id": `${SITE_URL}/#org` },
  },
  {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.webp`,
    image: `${SITE_URL}/og-image.jpg`,
    telephone: PHONE,
    sameAs: SAME_AS,
  },
  ...BRANCHES.map((b) => ({
    "@type": ["DanceSchool", "LocalBusiness"],
    "@id": `${SITE_URL}/#sucursal-${b.id}`,
    name: `${NAME} — ${b.name}`,
    url: `${SITE_URL}/#sucursal-${b.id}`,
    image: `${SITE_URL}/og-image.jpg`,
    telephone: PHONE,
    priceRange: "$$",
    description: `Clases de salsa para principiantes en ${b.name}, CDMX. Sin pareja y sin experiencia previa.`,
    parentOrganization: { "@id": `${SITE_URL}/#org` },
    address: {
      "@type": "PostalAddress",
      streetAddress: b.address.split(",")[0],
      addressLocality: b.id === "azcapotzalco" ? "Azcapotzalco" : "Benito Juárez",
      addressRegion: "Ciudad de México",
      postalCode: b.address.match(/\b\d{5}\b/)?.[0],
      addressCountry: "MX",
    },
    hasMap: `https://maps.google.com/maps?q=${encodeURIComponent(b.address)}`,
    openingHoursSpecification: b.hours.map((h) => {
      const [opens, closes] = parseRange(h.time)
      return { "@type": "OpeningHoursSpecification", dayOfWeek: DAYS[h.days], opens, closes }
    }),
  })),
  {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
]

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  )
}
