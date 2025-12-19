import React from "react";
import { Helmet } from "react-helmet";
import HeroSuscomAcademy from "./SuscomAcademy/HeroSuscomAcademy";
import AboutAcademy from "./SuscomAcademy/AboutAcademy";

const SuscomAcademy = () => {
  return (
    <div>
            {/* ================= SEO ================= */}
      <Helmet>
        <title>
          SUSCOM Academy | Skill Development & Professional Training Institute
        </title>

        <meta
          name="description"
          content="SUSCOM Academy provides professional skill development, technical training, and industry-oriented education to empower future-ready professionals."
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.suscom.in/academy"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="SUSCOM Academy"
        />
        <meta
          property="og:description"
          content="Skill development, technical education, and professional training by SUSCOM Academy."
        />
        <meta
          property="og:url"
          content="https://www.suscom.in/academy"
        />
        <meta
          property="og:image"
          content="https://www.suscom.in/og-academy.jpg"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="SUSCOM Academy"
        />
        <meta
          name="twitter:description"
          content="Professional training and skill development programs by SUSCOM Academy."
        />

        {/* Schema Markup */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: "SUSCOM Academy",
            url: "https://www.suscom.in/academy",
            parentOrganization: {
              "@type": "Organization",
              name: "SUSCOM Group of Companies",
              url: "https://www.suscom.in",
            },
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          })}
        </script>
      </Helmet>
      <HeroSuscomAcademy />
      <AboutAcademy/>
    </div>
  );
};

export default SuscomAcademy;
