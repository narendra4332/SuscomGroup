import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSusmechEntpri from "./SusmechEntpri/HeroSusmechEntpri";

const SumechEntpri = () => {
  return (
    <>
      {/* ================= SEO START ================= */}
      <Helmet>
        {/* Primary SEO */}
        <title>
          Susmech Enterprise | Engineering & Industrial Solutions | SUSCOM Group
        </title>

        <meta
          name="description"
          content="Susmech Enterprise, a part of SUSCOM Group, delivers reliable engineering, industrial, and mechanical solutions with a focus on quality, innovation, and operational excellence across India."
        />

        <meta
          name="keywords"
          content="Susmech Enterprise, SUSCOM Group, Mechanical Solutions India, Engineering Company India, Industrial Services"
        />

        {/* Indexing */}
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://www.suscom.in/susmech-enterprise"
        />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Susmech Enterprise | Engineering Arm of SUSCOM Group"
        />
        <meta
          property="og:description"
          content="Engineering and industrial solutions delivered with precision by Susmech Enterprise, part of SUSCOM Group."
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
        <meta
          name="twitter:title"
          content="Susmech Enterprise | SUSCOM Group"
        />
        <meta
          name="twitter:description"
          content="Engineering & industrial solutions by Susmech Enterprise, a trusted SUSCOM Group company."
        />
        <meta
          name="twitter:image"
          content="https://www.suscom.in/og/susmech-enterprise.jpg"
        />

        {/* Schema Markup */}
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
            },
            "areaServed": "India",
            "industry": "Engineering & Industrial Services"
          })}
        </script>
      </Helmet>
      {/* ================= SEO END ================= */}

      {/* Page Content */}
      <HeroSusmechEntpri />
    </>
  );
};

export default SumechEntpri;
