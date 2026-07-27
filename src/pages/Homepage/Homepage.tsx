import React, { useState, useEffect } from "react";

import { Header } from "../../components/Organisms/Header/Header";
import { HeaderMob } from "../../components/Organisms/HeaderMob/HeaderMob";
import { HomeWelc } from "../../components/Organisms/HomeWelc/HomeWelc";
import { TitleDesc } from "../../components/Organisms/TitleDesc/TitleDesc";
import { PicDesc } from "../../components/Organisms/PicDesc/PicDesc";
import { InfoCard } from "../../components/Organisms/InfoCard/InfoCard";
import { Title } from "../../components/Molecules/Title/Title";
import { Slider } from "../../components/Organisms/Slider/Slider";
import { DarkText } from "../../components/Organisms/DarkText/DarkText";
import { DarkTitleDesk } from "../../components/Organisms/DarkTitleDesc/DarkTitleDesc";
import { ServiceDesc } from "../../components/Organisms/ServiceDesc/ServiceDesc";
import { Footer } from "../../components/Organisms/Footer/Footer";
import { Openscreen } from "../../components/Molecules/Openscreen/Openscreen";
import { photos } from "../../static/serviceExp";
import { InterfInfo } from "../../components/Organisms/InterfInfo/InterfInfo";
import { BigPic } from "../../components/Organisms/BigPic/BigPic";
import { StatComp } from "../../components/Organisms/StatComp/StatComp";
import { Partners } from "../../components/Organisms/Partners/Partners";
import ServicesCTA from "../../components/ServicesCTA/ServicesCTA";
import { RecentProjects } from "../../components/RecentProjects/RecentProjects";

interface HomepageProps {
  theme?: "dark" | "light";
}

export function Homepage({ theme = "dark" }: HomepageProps) {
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
      <HomeWelc theme={theme} />
      <InterfInfo
        theme={theme}
        title="About us"
        description="We build websites that get noticed — and get results. At Hipl, we design custom websites for small businesses that want more than just an online presence. We focus on clean design, fast performance, and a user experience that turns visitors into customers."
      />
      <RecentProjects theme={theme} />

      {/* <BigPic video={2} title="Give Emotions" link="#" /> */}
      <StatComp
        theme={theme}
        isMarginTop={true}
        stats={[
          { value: "$300K+ ", label: "In total client sales" },
          { value: "3", label: "Years in business" },
          { value: "100%", label: "Project delivery rate" },
          { value: "7", label: "Industries served" },
        ]}
      />
      <ServicesCTA theme={theme} />
      <Footer theme={theme} />
    </div>
  );
}

export default Homepage;
