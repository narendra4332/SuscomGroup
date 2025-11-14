import React from "react";
import AboutSection from "../../components/AboutSection";
const AboutSuscomAgro = () => {
  return (
    <AboutSection
      title="Who Are We"
      icon="fas fa-leaf"
      description={
        <p>
          <strong>Suscom Agro Foods</strong> delivers high-quality, hygienically
          processed food essentials using modern techniques blended with
          traditional purity.
        </p>
      }
      cards={[
        {
          heading: "What We Do",
          items: [
            "Process food with purity & hygiene",
            "Use modern machinery for grinding & cleaning",
            "Provide nutrition-rich products",
            "Serve both retailers & wholesalers",
            "Maintain strict quality standards",
          ],
        },
        {
          heading: "Why Choose Us",
          items: [
            "100% hygienic processing",
            "Trusted food quality",
            "Experienced team",
            "Fast delivery",
            "Affordable pricing",
          ],
        },
        {
          heading: "Product Range",
          items: [
            "Chana Sattu",
            "Sugar Free Sattu",
            "Mix Sattu",
            "Daliya",
            "Poha",
            "Besan",
            "Moong Dal",
            "Masoor Dal",
            "Rajma",
            "Jowar & Bajra",
            "Maize Atta",
            "Urad Dal",
            "Chana Dal",
          ],
        },
      ]}
    />
  );
};

export default AboutSuscomAgro;
