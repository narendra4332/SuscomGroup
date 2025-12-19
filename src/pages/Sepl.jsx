import React from 'react'
import { Helmet } from 'react-helmet'
import HeroSepl from './Sepl/HeroSepl'
import AboutSepl from './Sepl/AboutSepl'
import Certificates from './Sepl/Certificates'
import ProductSepl from './Sepl/ProductSepl'
const Sepl = () => {
  return (
    <div>
            {/* ================= SEO ================= */}
      <Helmet>
        <title>
          SUSCOM Electromechnical Pvt. Ltd. | Industrial Automation & Engineering
        </title>

        <meta
          name="description"
          content="SUSCOM Electromechnical Pvt. Ltd. delivers industrial automation, electrical and mechanical engineering solutions across India with innovation and reliability."
        />

        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://www.suscom.in/sepl"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="SUSCOM Electromechnical Pvt. Ltd."
        />
        <meta
          property="og:description"
          content="Industrial automation and electromechanical engineering solutions by SUSCOM Electromechnical Pvt. Ltd."
        />
        <meta
          property="og:url"
          content="https://www.suscom.in/sepl"
        />
        <meta
          property="og:image"
          content="https://www.suscom.in/og-image.jpg"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="SUSCOM Electromechnical Pvt. Ltd."
        />
        <meta
          name="twitter:description"
          content="Trusted industrial automation and electromechanical solutions company in India."
        />

        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "SUSCOM Electromechnical Pvt. Ltd.",
            url: "https://www.suscom.in/sepl",
            parentOrganization: {
              "@type": "Organization",
              name: "SUSCOM Group of Companies",
              url: "https://www.suscom.in",
            },
            industry: "Industrial Automation & Engineering",
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          })}
        </script>
      </Helmet>
        <HeroSepl/>
        <AboutSepl/>
        <Certificates/>
        <ProductSepl/>
     
    </div>
  )
}

export default Sepl