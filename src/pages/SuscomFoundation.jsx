import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSuscomFoundation from "./SuscomFoundation/HeroSuscomFoundation";
import AboutFoundation from "./SuscomFoundation/AboutFoundation";

const SuscomFoundation = () => {
  return (
    <>
      {/* ================= SEO START ================= */}
      <Helmet>
        {/* Primary SEO */}
        <title>
          Suscom Foundation | Social Welfare, Education & Sustainability | SUSCOM Group
        </title>

        <meta
          name="description"
          content="Suscom Foundation, an initiative of SUSCOM Group, is dedicated to social welfare, education for underprivileged children, environmental sustainability, Gau Seva, and community development across India."
        />

        <meta
          name="keywords"
          content="Suscom Foundation, Social Welfare India, NGO India, Education for Orphans, Gau Seva, Tree Plantation, SUSCOM Group Foundation"
        />

        {/* Indexing */}
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://www.suscom.in/suscom-foundation"
        />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Suscom Foundation | Social Welfare Initiative of SUSCOM Group"
        />
        <meta
          property="og:description"
          content="Empowering society through education, sustainability, Gau Seva, and social welfare initiatives by Suscom Foundation."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.suscom.in/suscom-foundation"
        />
        <meta
          property="og:image"
          content="https://www.suscom.in/og/suscom-foundation.jpg"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Suscom Foundation | SUSCOM Group"
        />
        <meta
          name="twitter:description"
          content="Social welfare, education, sustainability & Gau Seva initiatives by Suscom Foundation."
        />
        <meta
          name="twitter:image"
          content="https://www.suscom.in/og/suscom-foundation.jpg"
        />

        {/* Schema Markup */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NGO",
            "name": "Suscom Foundation",
            "url": "https://www.suscom.in/suscom-foundation",
            "logo": "https://www.suscom.in/logo.png",
            "parentOrganization": {
              "@type": "Organization",
              "name": "SUSCOM Group",
              "url": "https://www.suscom.in"
            },
            "areaServed": "India",
            "foundingOrganization": "SUSCOM Group"
          })}
        </script>
      </Helmet>
      {/* ================= SEO END ================= */}

      {/* Page Content */}
      <HeroSuscomFoundation />
      <AboutFoundation />
    </>
  );
};

export default SuscomFoundation;
