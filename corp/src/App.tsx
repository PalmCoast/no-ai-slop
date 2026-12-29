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
import Assessment from "./pages/Assessment";
import AssessmentThanks from "./pages/AssessmentThanks";
import EnterpriseTopic from "./pages/EnterpriseTopic";
import Evidence from "./pages/Evidence";
import Labs from "./pages/Labs";
import Trust from "./pages/Trust";
import UmberFinchArticle from "./pages/UmberFinchArticle";
import ClaudeDesktopCleanup from "./pages/ClaudeDesktopCleanup";
import ClaudeDesktopCleanupThanks from "./pages/ClaudeDesktopCleanupThanks";
import { BUILD_FIRST_PAGES } from "../shared/buildFirst";
import { ENTERPRISE_TOPICS } from "../shared/enterpriseTopics";
import { ASSESSMENT_PATH } from "../shared/commercial";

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
        <Route path={ASSESSMENT_PATH} element={<Assessment />} />
        <Route path={`${ASSESSMENT_PATH}/thanks`} element={<AssessmentThanks />} />
        <Route path="/trust" element={<Trust />} />
        <Route path="/evidence" element={<Evidence />} />
        <Route path="/labs" element={<Labs />} />
        {ENTERPRISE_TOPICS.map((topic) => (
          <Route key={topic.path} path={topic.path} element={<EnterpriseTopic />} />
        ))}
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
        <Route path="/claude-desktop-umber-finch" element={<UmberFinchArticle />} />
        <Route path="/claude-desktop-cleanup" element={<ClaudeDesktopCleanup />} />
        <Route path="/claude-desktop-cleanup/thanks" element={<ClaudeDesktopCleanupThanks />} />
        <Route path="/hive" element={<Navigate to="/rankings" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
