import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layout Components
import Navbar from './components/Header/Nav';
import Footer from './components/Footer/footer';
import ScrollToTop from './components/common/ScrollToTop';

// Pages
import Home from './components/Home';
import About from './components/about';
import Testimonials from './components/testimonials';
import Blog from './components/blog';
import Contact from './components/contact';
import Events from './components/events';
import SignIn from './components/registation/signin';
import WhyMICR from './components/whymicr';
import Profile from './components/Profile';
import ChangePassword from './components/ChangePassword';

// Exam Pages
import RadiologyTech from './components/Exam/Radiologyt';
import RadiologyPhy from './components/Exam/Radiologyp';
import MICR2 from './components/Exam/micr2';
import Essential from './components/Exam/essential';
import Viva from './components/Exam/viva';

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Navbar />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/events" element={<Events />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/whymicr" element={<WhyMICR />} />

          {/* Protected Routes - Require Authentication */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/change-password" 
            element={
              <ProtectedRoute>
                <ChangePassword />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/Radiologyt" 
            element={
              <ProtectedRoute>
                <RadiologyTech />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/Radiologyp" 
            element={
              <ProtectedRoute>
                <RadiologyPhy />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/micr2" 
            element={
              <ProtectedRoute>
                <MICR2 />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/essential" 
            element={
              <ProtectedRoute>
                <Essential />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/viva" 
            element={
              <ProtectedRoute>
                <Viva />
              </ProtectedRoute>
            } 
          />
        </Routes>

        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;
