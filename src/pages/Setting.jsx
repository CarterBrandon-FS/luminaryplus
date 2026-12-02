import { useEffect, useState } from "react";
import { getTrending } from "../utils/tmdb";
import SettingsIntro from "../settingsoutput/SettingsIntro";
import AccountPanel from "../settingsoutput/AccountPanel";
import FaqSection from "../settingsoutput/FaqSection";
import SupportSection from "../settingsoutput/SupportSection";
import SettingTrialBanner from "../settingsoutput/SettingTrialBanner";

import "../styles/Setting.css";

// console.log(
//   "SettingsIntro:",
//   typeof SettingsIntro,
//   Array.isArray(SettingsIntro),
//   "AccountPanel:",
//   typeof AccountPanel,
//   Array.isArray(AccountPanel),
//   "FaqSection:",
//   typeof FaqSection,
//   Array.isArray(FaqSection),
//   "SupportSection:",
//   typeof SupportSection,
//   Array.isArray(SupportSection),
//   "SettingsTrialBanner:",
//   typeof SettingsTrialBanner,
//   Array.isArray(SettingsTrialBanner),
// );

function Setting() {
  const [posters, setPosters] = useState([]);

  useEffect(() => {
    // Load movie images from TMDB for the support artwork and banner.
    getTrending()
      .then((response) => setPosters(response.data.results.slice(0, 8)))
      .catch((error) => console.log("Could not load trending images:", error));
  }, []);

  return (
    <>
      <main className="settings-page">
        <SettingsIntro />
        <AccountPanel />
        <FaqSection />
        <SupportSection posters={posters} />
        <SettingTrialBanner posters={posters} />
      </main>
    </>
  );
}

export default Setting;
