import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSection from "../../components/HeroSection";

const HeroInfra = () => {
  return (
    <>
      {/* ================= PAGE CONTENT ================= */}
      <HeroSection
        title="SUSCOM Infra"
        subtitle="Infrastructure • Construction • Industrial Development"
        link={false}
      />
    </>
  );
};

export default HeroInfra;
