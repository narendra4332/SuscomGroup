import React from 'react'
import AboutUs from './About/AboutUs'
import { Helmet } from 'react-helmet'

const About = () => {
  return (
    <div>
       {/* ================= SEO ================= */}
      <Helmet>
        <title>
          About SUSCOM Group | Vision, Leadership & Growth Story
        </title>

        <meta
          name="description"
          content="Learn about SUSCOM Group – our vision, leadership, values, and journey across engineering, IT, energy, infrastructure and social welfare in India."
        />

        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.suscom.in/about" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About SUSCOM Group" />
        <meta
          property="og:description"
          content="Discover SUSCOM Group’s vision, leadership, social initiatives, and growth journey across multiple industries."
        />
        <meta property="og:url" content="https://www.suscom.in/about" />
        <meta
          property="og:image"
          content="https://www.suscom.in/og-image.jpg"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About SUSCOM Group" />
        <meta
          name="twitter:description"
          content="Know more about SUSCOM Group’s leadership, mission and vision."
        />

        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About SUSCOM Group",
            url: "https://www.suscom.in/about",
            description:
              "About SUSCOM Group – an Indian diversified organization working in engineering, IT, energy, infrastructure and social welfare.",
            publisher: {
              "@type": "Organization",
              name: "SUSCOM Group of Companies",
              url: "https://www.suscom.in",
            },
          })}
        </script>
      </Helmet>
        <AboutUs/>
    </div>
  )
}

export default About