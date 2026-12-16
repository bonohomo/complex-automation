import { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { ArticlePage } from "./pages/ArticlePage";
import { BlogPage } from "./pages/BlogPage";
import { CompanyPage } from "./pages/CompanyPage";
import { ContactsPage } from "./pages/ContactsPage";
import { DocumentsPage } from "./pages/DocumentsPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { UiKitPage } from "./pages/UiKitPage";

export default function App() {
  const { pathname, hash, search } = useLocation();
  const path = pathname.replace(/\/$/, "");
  useEffect(() => {
    const title = document.querySelector("main h1")?.textContent;
    document.title =
      (path && title ? title : "Автоматизация промышленных предприятий") +
      " — Комплексная автоматизация";
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [path, hash, search]);
  if (path === "/ui-kit" || search === "?kit") return <UiKitPage />;
  if (!path && ["#blog", "#about", "#contacts"].includes(hash))
    return <Navigate replace to={"/" + hash.slice(1)} />;
  return (
    <>
      <Header key={path} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<CompanyPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
