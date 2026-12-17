import { BrowserRouter, Route, Routes } from "react-router-dom";
import WebsiteLayout from "./layouts/WebsiteLayout";
import Home from "./pages/website/Home";
import Projects from "./pages/website/Projects";
import Project from "./pages/website/Project";
import About from "./pages/website/About";
import Contact from "./pages/website/Contact";
import Services from "./pages/website/Services";
import { Toaster } from "react-hot-toast";
import SEO from "./components/SEO";
import KnowledgeHub from "./pages/website/KnowledgeHub";
import ArticlePage from "./pages/website/Article";
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import CreateArticle from "./admin/pages/CreateArticle";
import { DashboardProvider } from "./context/DashboardContext";
import ScrollToTop from "./components/website-components/ScrollToTop";

const App = () => {
  return (
    <BrowserRouter>
      <SEO />
      <ScrollToTop />

      <Routes>
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/knowledge-hub" element={<KnowledgeHub />} />
          <Route path="/knowledge/:id" element={<ArticlePage />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route
          element={
            <DashboardProvider>
              <AdminLayout />
            </DashboardProvider>
          }
        >
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/createArticle" element={<CreateArticle />} />
        </Route>
      </Routes>

      <Toaster position="top-right" />
    </BrowserRouter>
  );
};

export default App;
