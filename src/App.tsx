import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

// Sections
import Hero from '@/sections/Hero';
import Services from '@/sections/Services';
import Cities from '@/sections/Cities';
import WhySection from '@/sections/WhySection';
import Process from '@/sections/Process';
import Testimonials from '@/sections/Testimonials';
import Pricing from '@/sections/Pricing';
import DashboardPreview from '@/sections/DashboardPreview';
import Partners from '@/sections/Partners';
import About from '@/sections/About';
import FAQ from '@/sections/FAQ';
import Contact from '@/sections/Contact';

// Pages
import Login from '@/pages/Login';
import RegisterCompany from '@/pages/RegisterCompany';
import UserDashboard from '@/pages/UserDashboard';
import AdminDashboard from '@/pages/AdminDashboard';

// Protected Route Component
function ProtectedRoute({ children, requireAdmin = false }: { children: React.ReactNode; requireAdmin?: boolean }) {
  const { isAuthenticated, isAdmin } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
}

// Landing Page Component
function LandingPage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Cities />
        <WhySection />
        <Process />
        <Testimonials />
        <Pricing />
        <DashboardPreview />
        <Partners />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function AppContent() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register-company" element={<RegisterCompany />} />
      
      {/* Protected Routes */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute requireAdmin>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      
      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
