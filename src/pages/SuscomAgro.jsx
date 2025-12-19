import React from 'react'
import { Helmet } from 'react-helmet'
import HeroSuscomAgro from './SuscomAgro/HeroSuscomAgro'
import AboutSuscomAgro from './SuscomAgro/AboutSuscomAgro'
import ProductsAgro from './SuscomAgro/ProductsAgro'

const SuscomAgro = () => {
  return (
    <div>
            {/* ================= SEO ================= */}
      <Helmet>
        <title>
          SUSCOM Agro Foods Processing Unit | Agro Food Processing Company
        </title>

        <meta
          name="description"
          content="SUSCOM Agro Foods Processing Unit specializes in agro-based food processing, quality agricultural products, and sustainable FMCG solutions in India."
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.suscomagro.in/"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="SUSCOM Agro Foods Processing Unit"
        />
        <meta
          property="og:description"
          content="Agro-based food processing, agricultural products, and FMCG solutions by SUSCOM Agro Foods."
        />
        <meta
          property="og:url"
          content="https://www.suscomagro.in/"
        />
        <meta
          property="og:image"
          content="https://www.suscom.in/og-agro.jpg"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="SUSCOM Agro Foods Processing Unit"
        />
        <meta
          name="twitter:description"
          content="Agro food processing and FMCG solutions by SUSCOM Agro Foods."
        />

        {/* Schema Markup */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "SUSCOM Agro Foods Processing Unit",
            url: "https://www.suscomagro.in/",
            parentOrganization: {
              "@type": "Organization",
              name: "SUSCOM Group of Companies",
              url: "https://www.suscom.in",
            },
            industry: "Agro Food Processing & FMCG",
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          })}
        </script>
      </Helmet>
        <HeroSuscomAgro/>
        <AboutSuscomAgro/>
        <ProductsAgro/>
    </div>
  )
}

export default SuscomAgro