import React, { useState, useEffect } from "react";
import { Header } from "../../components/Organisms/Header/Header";
import { HeaderMob } from "../../components/Organisms/HeaderMob/HeaderMob";
import { Title } from "../../components/Molecules/Title/Title";
import { Footer } from "../../components/Organisms/Footer/Footer";
import { ServicesHero } from "../../components/ServicesHero/ServicesHero";
import { ServiceGrid } from "../../components/ServiceGrid/ServiceGrid";
import { ServiceProcess } from "../../components/ServiceProcess/ServiceProcess";
import ServicesCTA from "../../components/ServicesCTA/ServicesCTA";

interface ServicesProps {
  theme?: "dark" | "light";
}

export function Services({ theme = "dark" }: ServicesProps) {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0,
  );

  // Force window to scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div style={{ paddingTop: "1px", marginTop: "-1px" }}>
      {windowWidth <= 1100 ? (
        <HeaderMob theme={theme} isWhite={false} />
      ) : (
        <Header theme={theme} isWhite={false} />
      )}
      <ServicesHero theme={theme} />
      <ServiceGrid theme={theme} />
      <ServiceProcess theme={theme} />
      <ServicesCTA theme={theme} />
      {/* <Title title="Ready to get started?" link="/contact" /> */}
      <Footer theme={theme} />
    </div>
  );
}

export default Services;
