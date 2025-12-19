import React from 'react'
import { Helmet } from 'react-helmet'
import HeroSit from './Sit/HeroSit'
import HeroAbout from './Sit/AboutSit'

const Sit = () => {
  return (
    <div>
           {/* ================= SEO ================= */}
      <Helmet>
        <title>
          SUSCOM Information Technology | IT Services & Web Solutions
        </title>

        <meta
          name="description"
          content="SUSCOM Information Technology delivers innovative IT services, Web development, digital transformation, and technology consulting across India."
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.suscom.in/sit"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="SUSCOM Information Technology"
        />
        <meta
          property="og:description"
          content="IT services, Web development, and digital transformation solutions by SUSCOM Information Technology."
        />
        <meta
          property="og:url"
          content="https://www.suscom.in/sit"
        />
        <meta
          property="og:image"
          content="https://www.suscom.in/og-it.jpg"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="SUSCOM Information Technology"
        />
        <meta
          name="twitter:description"
          content="Innovative IT services and Web solutions by SUSCOM Information Technology."
        />

        {/* Schema Markup */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "SUSCOM Information Technology",
            url: "https://www.suscom.in/sit",
            parentOrganization: {
              "@type": "Organization",
              name: "SUSCOM Group of Companies",
              url: "https://www.suscom.in",
            },
            industry: "Information Technology & Web Services",
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          })}
        </script>
      </Helmet>
        <HeroSit/>
        <HeroAbout/>
    </div>
  )
}

export default Sit