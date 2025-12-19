import React from 'react'
import HeroInfra from './SuscomInfra/HeroInfra'
import AboutInfra from './SuscomInfra/AboutInfra'
import { Helmet } from 'react-helmet'

const SuscomInfra = () => {
  return (
    <div>
      {/* ================= SEO ================= */}
      <Helmet>
        <title>
          SUSCOM Infra | Infrastructure Development & Industrial Solutions
        </title>

        <meta
          name="description"
          content="SUSCOM Infra delivers reliable infrastructure development, industrial construction, and smart infrastructure solutions across India."
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.suscom.in/infra"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="SUSCOM Infra"
        />
        <meta
          property="og:description"
          content="Infrastructure development, construction, and industrial solutions by SUSCOM Infra."
        />
        <meta
          property="og:url"
          content="https://www.suscom.in/infra"
        />
        <meta
          property="og:image"
          content="https://www.suscom.in/og-infra.jpg"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="SUSCOM Infra"
        />
        <meta
          name="twitter:description"
          content="Industrial and infrastructure development services by SUSCOM Infra."
        />

        {/* Schema Markup */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "SUSCOM Infra",
            url: "https://www.suscom.in/infra",
            parentOrganization: {
              "@type": "Organization",
              name: "SUSCOM Group of Companies",
              url: "https://www.suscom.in",
            },
            industry: "Infrastructure Development & Construction",
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          })}
        </script>
      </Helmet>
        <HeroInfra/>
        <AboutInfra/>
    </div>
  )
}

export default SuscomInfra