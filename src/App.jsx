import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";

// import pages
import Dashboard from "./pages/Dashboard";
import Details from "./pages/Details";
import Search from "./pages/Search";
import Subscription from "./pages/Subscription";
import Setting from "./pages/Setting";
import Kids from "./pages/Kids";
import Series from "./pages/Series";
import TVDetails from "./pages/TVDetails";
import Cookies from "./pages/Cookies";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
// import PrivacyPolicyIntro from "./_auth_/PrivacyPolicyIntro";
import RefundPolicyInfo from "./pages/RefundPolicyInfo";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Genres from "./pages/Genres";

// import header and footer component
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// styles imports
import "./styles/Navbar.css";
import "./styles/Footer.css";

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/movie/:id" element={<Details />} />
        <Route path="/search" element={<Search />} />
        <Route path="*" element={<Dashboard />} />
        <Route path="/subscriptions" element={<Subscription />} />
        <Route path="/settings" element={<Setting />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/series" element={<Series />} />
        <Route path="/tv/:id" element={<TVDetails />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refund-policy" element={<RefundPolicyInfo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/genres/:mediaType" element={<Genres />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
