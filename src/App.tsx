import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import "./App.css";

import { Homepage } from "./pages/Homepage/Homepage";
import { ContactPage } from "./pages/ContactPage/ContactPage";
import { PortfolioPage } from "./pages/PortfolioPage/Portfolio";
import { Services } from "./pages/ServicesPage/Services";

import ProjectAnDesignPage from "./pages/PortfolioPage/ProjectAnDesign/ProjectAnDesignPage";
import KazaHealthNBeautyPage from "./pages/PortfolioPage/KazaHealthNBeauty/KazaHealthNBeautyPage";
import ArtBloomsPage from "./pages/PortfolioPage/ArtBlooms/ArtBloomsPage";
import SVSTopTaxPage from "./pages/PortfolioPage/SVSTopTax/SVSTopTaxPage";
import PurPros360Page from "./pages/PortfolioPage/PurPros360/PurPros360Page";
import BETTransportPage from "./pages/PortfolioPage/BETTransport/BETTransportPage";
import CafePopPage from "./pages/PortfolioPage/CafePop/CafePopPage";

import IntroAnimation from "./components/IntroAnimation/IntroAnimation";
import { playClickSound } from "./utils/sounds";
import { useAudioSettings } from "./utils/audioSettings";
import { useThemeSettings } from "./utils/themeSettings";

const INTRO_SESSION_KEY = "introPlayed";

// ScrollToTop helper component contained within the same file
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [showIntro, setShowIntro] = useState(
    () => !sessionStorage.getItem(INTRO_SESSION_KEY),
  );

  const { isMuted } = useAudioSettings();
  const { theme } = useThemeSettings();

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem(INTRO_SESSION_KEY, "true");
  };

  /*
    Click Sound Listener
  */
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (isMuted) return;

      const target = e.target as HTMLElement | null;

      if (
        target?.closest(
          "button, a, [role='button'], header, nav, header *, nav *",
        )
      ) {
        playClickSound();
      }
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, [isMuted]);

  return (
    <>
      {showIntro && (
        <IntroAnimation
          duration={3000}
          onComplete={handleIntroComplete}
          theme={theme}
          isMuted={isMuted}
        />
      )}

      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Homepage theme={theme} />} />
          <Route path="/Services" element={<Services theme={theme} />} />
          <Route path="/portfolio" element={<PortfolioPage theme={theme} />} />
          <Route
            path="/portfolio/project-andesign"
            element={<ProjectAnDesignPage theme={theme} />}
          />
          <Route
            path="/portfolio/kaza-health-n-beauty"
            element={<KazaHealthNBeautyPage theme={theme} />}
          />
          <Route
            path="/portfolio/art-blooms"
            element={<ArtBloomsPage theme={theme} />}
          />
          <Route
            path="/portfolio/svs-top-tax"
            element={<SVSTopTaxPage theme={theme} />}
          />
          <Route
            path="/portfolio/pur-pros-360"
            element={<PurPros360Page theme={theme} />}
          />
          <Route
            path="/portfolio/bet-transport"
            element={<BETTransportPage theme={theme} />}
          />
          <Route
            path="/portfolio/cafepop"
            element={<CafePopPage theme={theme} />}
          />
          <Route path="/contact" element={<ContactPage theme={theme} />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
