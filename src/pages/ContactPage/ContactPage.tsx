import React, { useState, useEffect } from "react";

import { Header } from "../../components/Organisms/Header/Header";
import { HeaderMob } from "../../components/Organisms/HeaderMob/HeaderMob";
import { Footer } from "../../components/Organisms/Footer/Footer";
import { ContactInfo } from "../../components/Organisms/ContactInfo/ContactInfo";

interface ContactPageProps {
  theme?: "dark" | "light";
}

export function ContactPage({ theme = "dark" }: ContactPageProps) {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0,
  );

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

      <ContactInfo theme={theme} />

      <Footer theme={theme} />
    </div>
  );
}

export default ContactPage;
