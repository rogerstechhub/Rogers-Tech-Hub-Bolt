import { lazy, Suspense } from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollTopButton from '@/components/ScrollTopButton';
import AIAssistant from '@/components/AIAssistant';
import VisitorTracker from '@/components/VisitorTracker';
import SiteShareButton from '@/components/SiteShareButton';

// Load page modules only when their routes are visited to keep the initial bundle small.
const Home = lazy(() => import('@/pages/Home'));
const GrowthLab = lazy(() => import('@/pages/GrowthLab'));
const PlatformHub = lazy(() => import('@/pages/PlatformHub'));
const About = lazy(() => import('@/pages/About'));
const Services = lazy(() => import('@/pages/Services'));
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'));
const Pricing = lazy(() => import('@/pages/Pricing'));
const Portfolio = lazy(() => import('@/pages/Portfolio'));
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const Projects = lazy(() => import('@/pages/Projects'));
const Blog = lazy(() => import('@/pages/Blog'));
const PostDetail = lazy(() => import('@/pages/PostDetail'));
const Community = lazy(() => import('@/pages/Community'));
const Partners = lazy(() => import('@/pages/Partners'));
const Testimonials = lazy(() => import('@/pages/Testimonials'));
const Reviews = lazy(() => import('@/pages/Reviews'));
const ProjectPlanner = lazy(() => import('@/pages/ProjectPlanner'));
const Contact = lazy(() => import('@/pages/Contact'));
const Faq = lazy(() => import('@/pages/Faq'));
const Help = lazy(() => import('@/pages/Help'));
const News = lazy(() => import('@/pages/News'));
const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const VerifyEmail = lazy(() => import('@/pages/auth/VerifyEmail'));
const ForgotPassword = lazy(() => import('@/pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('@/pages/auth/ResetPassword'));
const AccountRecovery = lazy(() => import('@/pages/auth/AccountRecovery'));
const Dashboard = lazy(() => import('@/pages/dashboard/Dashboard'));
const Admin = lazy(() => import('@/pages/admin/Admin'));
const Profile = lazy(() => import('@/pages/dashboard/Profile'));
const Privacy = lazy(() => import('@/pages/legal/Privacy'));
const Terms = lazy(() => import('@/pages/legal/Terms'));
const Cookies = lazy(() => import('@/pages/legal/Cookies'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ScrollToTop />
        <VisitorTracker />
        <div className="min-h-screen flex flex-col">
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-bg focus:px-4 focus:py-3 focus:text-fg focus:shadow-card">Skip to main content</a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1">
            <Suspense fallback={<div className="min-h-[50vh] grid place-items-center px-4 text-sm text-slate-500" role="status" aria-live="polite">Loading page…</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/growth-lab" element={<GrowthLab />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/portfolio/:slug" element={<ProjectDetail />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<PostDetail />} />
                <Route path="/community" element={<PlatformHub />} />
                <Route path="/platform" element={<PlatformHub />} />
                <Route path="/partners" element={<Partners />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/project-planner" element={<ProjectPlanner />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/help" element={<Help />} />
                <Route path="/news" element={<News />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/signup" element={<Navigate to="/register" replace />} />
                <Route path="/verify-email" element={<VerifyEmail />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/account-recovery" element={<AccountRecovery />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/dashboard/profile" element={<Profile />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
        <WhatsAppButton />
        <ScrollTopButton />
        <SiteShareButton />
        <AIAssistant />
      </AuthProvider>
    </ThemeProvider>
  );
}
