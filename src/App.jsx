import React, { useState, useCallback, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useSEO } from './hooks/useSEO';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/layout/ProtectedRoute';
import LeadModalForm from './components/common/LeadModalForm';
import BrochureModal from './components/common/BrochureModal';
import Toast from './components/common/Toast';

import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailsPage from './pages/CourseDetailsPage';
import ProjectsPage from './pages/ProjectsPage';
import VerifyCertificatePage from './pages/VerifyCertificatePage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ClientPortalPage from './pages/ClientPortalPage';

function AppShell() {
  const { pathname } = useLocation();
  const [modalConfig, setModalConfig] = useState(null);
  const [toast, setToast] = useState(null);

  useSEO(pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const showToast = useCallback((message, tone = 'success') => {
    setToast({ message, tone });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3600);
  }, []);

  const openModal = useCallback((config) => setModalConfig(config), []);
  const closeModal = useCallback(() => setModalConfig(null), []);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-obsidian font-sans antialiased">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage openModal={openModal} />} />
          <Route path="/services" element={<ServicesPage openModal={openModal} />} />
          <Route path="/courses" element={<CoursesPage openModal={openModal} />} />
          <Route path="/courses/:slug" element={<CourseDetailsPage openModal={openModal} />} />
          <Route path="/projects" element={<ProjectsPage openModal={openModal} />} />
          <Route path="/verify.html" element={<VerifyCertificatePage showToast={showToast} />} />
          <Route path="/careers" element={<CareersPage showToast={showToast} />} />
          <Route path="/contact" element={<ContactPage showToast={showToast} />} />
          <Route path="/login" element={<LoginPage showToast={showToast} />} />
          <Route path="/register" element={<RegisterPage showToast={showToast} />} />
          <Route
            path="/portal"
            element={
              <ProtectedRoute>
                <ClientPortalPage openModal={openModal} showToast={showToast} />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<HomePage openModal={openModal} />} />
        </Routes>
      </main>

      <Footer />

      {modalConfig?.type === 'brochure' && (
        <BrochureModal kind={modalConfig.brochureKind} onClose={closeModal} />
      )}

      {(modalConfig?.type === 'demo' || modalConfig?.type === 'quote') && (
        <LeadModalForm
          type={modalConfig.type}
          subject={modalConfig.subject}
          onClose={closeModal}
          onSuccess={(msg) => {
            closeModal();
            showToast(msg, 'success');
          }}
        />
      )}

      {toast && <Toast message={toast.message} tone={toast.tone} />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}
