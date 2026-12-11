import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Buzz from "./pages/Buzz";
import Rankings from "./pages/Rankings";
import Build from "./pages/Build";
import Consult from "./pages/Consult";
import Triage from "./pages/Triage";
import SendYourBill from "./pages/SendYourBill";
import PostQuantum from "./pages/PostQuantum";
import Readiness from "./pages/Readiness";
import Concierge from "./pages/Concierge";
import VsHiring from "./pages/VsHiring";
import Disclosure from "./pages/Disclosure";
import BotLock from "./pages/BotLock";
import Sonaris from "./pages/Sonaris";
import NotFound from "./pages/NotFound";
import Ads from "./pages/Ads";
import AdsThanks from "./pages/AdsThanks";
import BuildFirstPage from "./pages/BuildFirstPage";
import { BUILD_FIRST_PAGES } from "../shared/buildFirst";

export default function App() {
  return (
    <Routes>
      <Route path="/ads" element={<Ads />} />
      <Route path="/ads/thanks" element={<AdsThanks />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/buzz" element={<Buzz />} />
        <Route path="/rankings" element={<Rankings />} />
        <Route path="/build" element={<Build />} />
        <Route path="/consult" element={<Consult />} />
        <Route path="/send-your-bill" element={<SendYourBill />} />
        <Route path="/triage" element={<Triage />} />
        <Route path="/consult/ai-consultant-cost" element={<Navigate to="/consult" replace />} />
        <Route path="/post-quantum" element={<PostQuantum />} />
        <Route path="/readiness" element={<Readiness />} />
        <Route path="/concierge" element={<Concierge />} />
        <Route path="/concierge/vs-hiring" element={<VsHiring />} />
        {BUILD_FIRST_PAGES.map((page) => (
          <Route key={page.path} path={page.path} element={<BuildFirstPage />} />
        ))}
        <Route path="/disclosure" element={<Disclosure />} />
        <Route path="/bot-lock" element={<BotLock />} />
        <Route path="/sonaris" element={<Sonaris />} />
        <Route path="/hive" element={<Navigate to="/rankings" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
