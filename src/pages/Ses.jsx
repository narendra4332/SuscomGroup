import React from 'react'
import { Helmet } from 'react-helmet'
import HeroSes from './Ses/HeroSes'
import AboutSes from './Ses/AboutSes'
import ProductsSes from './Ses/ProductsSes'
import { Import } from 'lucide-react'

const Ses = () => {
  return (
    <div>
            {/* ================= SEO ================= */}
      <Helmet>
        <title>
          SUSCOM Energy Solutions | Renewable & Sustainable Energy Company
        </title>

        <meta
          name="description"
          content="SUSCOM Energy Solutions provides innovative renewable energy, solar power, and sustainable energy solutions across India."
        />

        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://www.suscom.in/ses"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="SUSCOM Energy Solutions"
        />
        <meta
          property="og:description"
          content="Renewable, solar, and sustainable energy solutions by SUSCOM Energy Solutions."
        />
        <meta
          property="og:url"
          content="https://www.suscom.in/ses"
        />
        <meta
          property="og:image"
          content="https://www.suscom.in/og-energy.jpg"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="SUSCOM Energy Solutions"
        />
        <meta
          name="twitter:description"
          content="Innovative renewable and sustainable energy solutions company in India."
        />

        {/* Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "SUSCOM Energy Solutions",
            url: "https://www.suscom.in/ses",
            parentOrganization: {
              "@type": "Organization",
              name: "SUSCOM Group of Companies",
              url: "https://www.suscom.in",
            },
            industry: "Renewable Energy & Sustainability",
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          })}
        </script>
      </Helmet>
        <HeroSes/>
        <AboutSes/>
        <ProductsSes/>
    </div>
  )
}

export default Ses