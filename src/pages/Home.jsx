import Hero from "./Home/Hero";
import Industries from "./Home/Industries";
import ContactCTA from "./Home/ContactCTA";
import Pioneers from "./Home/Pioneers";
import CompanyCard from "./Home/CompanyCard";
import { Helmet } from "react-helmet";

export default function Home() {
  return (
    <div>
      <Helmet>
        {/* ===== PRIMARY SEO ===== */}
        <title>
          SUSCOM Group of Companies | Engineering, Energy, IT & Infrastructure India
        </title>

        <meta
          name="description"
          content="Suscom Group is a pioneering organization committed to social welfare, innovation, and spiritual growth while creating long-term value for society and business."
        />

        <meta name="author" content="SUSCOM Group" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.suscom.in/" />

        {/* ===== OPEN GRAPH (WhatsApp / Facebook) ===== */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="SUSCOM Group of Companies"
        />
        <meta
          property="og:description"
          content="Suscom Group is a pioneering organization committed to social welfare, innovation, and spiritual growth while creating long-term value for society and business."
        />
        <meta
          property="og:url"
          content="https://www.suscom.in/"
        />
        <meta
          property="og:image"
          content="https://www.suscom.in/og-image.jpg"
        />

        {/* ===== TWITTER ===== */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="SUSCOM Group of Companies"
        />
        <meta
          name="twitter:description"
          content="A pioneering Indian organization focused on social welfare, innovation, and sustainable growth."
        />
        <meta
          name="twitter:image"
          content="https://www.suscom.in/og-image.jpg"
        />

        {/* ===== STRUCTURED DATA (SCHEMA) ===== */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "SUSCOM Group of Companies",
            url: "https://www.suscom.in",
            logo: "https://www.suscom.in/logo.png",
            description:
              "Suscom Group is a pioneering organization committed to social welfare, innovation, and spiritual growth while creating long-term value for society and business.",
            founder: {
              "@type": "Person",
              name: "Bhartendu Bhushan"
            },
            industry: [
              "Engineering",
              "Energy",
              "Information Technology",
              "Infrastructure",
              "Agro Processing",
              "Social Welfare"
            ],
            areaServed: "India"
          })}
        </script>
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Hero />
      <Pioneers />
      <CompanyCard />
      <Industries />
      <ContactCTA />
    </div>
  );
}
