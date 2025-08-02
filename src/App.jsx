import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Route Protection
import ProtectedRoute from './components/ProtectedRoute';

// Layout
import Navbar from './components/Header/Nav';
import Footer from './components/Footer/footer';
import ScrollToTop from './components/common/ScrollToTop';

// Public Pages
import Home from './components/Home';
import About from './components/about';
import Testimonials from './components/testimonials';
import Blog from './components/blog';
import Contact from './components/contact';
import Events from './components/events';
import SignIn from './components/registation/signin';
import WhyMICR from './components/whymicr';
import Courses from './components/courses';
import Reusecourse from './components/Reusecourse';

// Exam Pages
import RadiologyTech from './components/Exam/Radiologyt';
import RadiologyPhy from './components/Exam/Radiologyp';
import MICR2 from './components/Exam/micr2';
import Essential from './components/Exam/essential';
import Viva from './components/Exam/viva';

// Protected Pages
import Profile from './components/Profile';
import ChangePassword from './components/ChangePassword';
import Payment from './components/Payment';
import CourseVideos from './components/CourseVideos';
import PaymentProtectedRoute from './components/PaymentProtectedRoute';
import MyCourses from './components/MyCourses';
import MockTestLanding from './components/MockTestLanding';
import MockTest from './components/MockTest';
import TestHistory from './components/TestHistory';
import AnalyticsDashboard from './components/AnalyticsDashboard';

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
          <Route path="/courses" element={<Courses />} />
          <Route path="/reusecourse" element={<Reusecourse />} />

          {/* Exam Routes */}
          <Route path="/Radiologyt" element={<RadiologyTech />} />
          <Route path="/Radiologyp" element={<RadiologyPhy />} />
          <Route path="/micr2" element={<MICR2 />} />
          <Route path="/essential" element={<Essential />} />
          <Route path="/viva" element={<Viva />} />

          {/* Dynamic Course Route */}
          <Route path="/programs/:slug" element={<Reusecourse />} />

          {/* Protected Routes */}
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
            path="/my-courses"
            element={
              <ProtectedRoute>
                <MyCourses />
              </ProtectedRoute>
            }
          />
          
          {/* Payment Routes */}
          <Route
            path="/payment/:courseSlug"
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            }
          />
          
          {/* Payment Protected Routes */}
          <Route
            path="/course-videos/:courseSlug"
            element={
              <PaymentProtectedRoute>
                <CourseVideos />
              </PaymentProtectedRoute>
            }
          />
          
          {/* Mock Test Routes */}
          <Route path="/mock-test" element={<MockTestLanding />} />
          <Route path="/mock-test/:testId" element={<MockTest />} />
          <Route path="/test-history" element={<ProtectedRoute><TestHistory /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><AnalyticsDashboard /></ProtectedRoute>} />
        </Routes>

        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;
