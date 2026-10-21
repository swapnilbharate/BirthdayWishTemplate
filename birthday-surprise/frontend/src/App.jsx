import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import MusicPlayer from './components/MusicPlayer';
import { MusicProvider } from './context/MusicContext';

// Pages
import LandingPage from './pages/LandingPage';
import LetterPage from './pages/LetterPage';
import InteractivePage from './pages/InteractivePage';
import GalleryPage from './pages/GalleryPage';
import InvitationPage from './pages/InvitationPage';
import BookingPage from './pages/BookingPage';
import ConfirmationPage from './pages/ConfirmationPage';
import CelebrationPage from './pages/CelebrationPage';
import AdminDashboard from './pages/AdminDashboard';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/letter" element={<LetterPage />} />
        <Route path="/playground" element={<InteractivePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/invitation" element={<InvitationPage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
        <Route path="/celebration" element={<CelebrationPage />} />
        <Route path="/admin-secret-route-123" element={<AdminDashboard />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <MusicProvider>
      <Router>
        {/* Only show custom cursor on desktop to avoid mobile touch issues */}
        <div className="hidden md:block">
          <CustomCursor />
        </div>
        <MusicPlayer />
        <AnimatedRoutes />
      </Router>
    </MusicProvider>
  );
}

export default App;
