import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSusmechEntpri from "./SusmechEntpri/HeroSusmechEntpri";
import AboutSusmech from "./SusmechEntpri/AboutSusmech";

const SusmechEnrpri = () => {
  return (
    <>
      {/* ================= SEO START ================= */}
      <Helmet>
        {/* Primary SEO */}
        <title>
          Susmech Enterprise | Industrial & Mechanical Solutions in India | SUSCOM Group
        </title>

        <meta
          name="description"
          content="Susmech Enterprise, a unit of SUSCOM Group, delivers reliable industrial, mechanical, fabrication, and engineering solutions across India with quality, innovation, and expertise."
        />

        <meta
          name="keywords"
          content="Susmech Enterprise, Susmech Engineering, Mechanical Solutions India, Industrial Fabrication, SUSCOM Group, Engineering Company India"
        />

        {/* Indexing */}
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://www.suscom.in/susmech-enterprise"
        />

        {/* Open Graph */}
        <meta property="og:title" content="Susmech Enterprise | SUSCOM Group" />
        <meta
          property="og:description"
          content="Trusted mechanical and industrial engineering solutions by Susmech Enterprise, a SUSCOM Group company."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.suscom.in/susmech-enterprise"
        />
        <meta
          property="og:image"
          content="https://www.suscom.in/og/susmech-enterprise.jpg"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Susmech Enterprise | SUSCOM Group" />
        <meta
          name="twitter:description"
          content="Industrial & mechanical engineering solutions by Susmech Enterprise."
        />
        <meta
          name="twitter:image"
          content="https://www.suscom.in/og/susmech-enterprise.jpg"
        />

        {/* Schema (Organization) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Susmech Enterprise",
            "url": "https://www.suscom.in/susmech-enterprise",
            "logo": "https://www.suscom.in/logo.png",
            "parentOrganization": {
              "@type": "Organization",
              "name": "SUSCOM Group",
              "url": "https://www.suscom.in"
            }
          })}
        </script>
      </Helmet>
      {/* ================= SEO END ================= */}

      {/* Page Content */}
      <HeroSusmechEntpri />
      <AboutSusmech />
    </>
  );
};

export default SusmechEnrpri;
