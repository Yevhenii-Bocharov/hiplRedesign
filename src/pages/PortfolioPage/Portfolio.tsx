import { useState, useEffect } from "react";

import { Header } from "../../components/Organisms/Header/Header";
import { HeaderMob } from "../../components/Organisms/HeaderMob/HeaderMob";
import { Title } from "../../components/Molecules/Title/Title";
import { Footer } from "../../components/Organisms/Footer/Footer";
import { TextTitle } from "../../components/Organisms/TextTItle/TextTItle";
import PortfolioList from "../../components/Organisms/PortfolioList/PortfolioList";
import { portfolioItems } from "./portfolioData";
import ServicesCTA from "../../components/ServicesCTA/ServicesCTA";
import PortfolioHero from "../../components/PortfolioHero/PortfolioHero";

interface PortfolioPageProps {
  theme?: "dark" | "light";
}

export function PortfolioPage({ theme = "dark" }: PortfolioPageProps) {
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
      {/* Conditionally render Header based on window width */}
      {windowWidth <= 1100 ? (
        <HeaderMob theme={theme} />
      ) : (
        <Header theme={theme} />
      )}
      <PortfolioHero theme={theme} />
      <PortfolioList items={portfolioItems} theme={theme} />
      <ServicesCTA theme={theme} />
      <Footer theme={theme} />
    </div>
  );
}

export default PortfolioPage;
