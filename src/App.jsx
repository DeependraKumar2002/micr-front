import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { useSelector } from 'react-redux'

// Context
import { AuthProvider } from './context/AuthContext'

// Layout
import Navbar from './components/Header/Nav'
import Footer from './components/Footer/footer'
import ScrollToTop from './components/common/ScrollToTop'

// Public Pages (new app)
import HomeNew from './components/Home'
import About from './components/about'
import Testimonials from './components/testimonials'
import Blog from './components/blog'
import Contact from './components/contact'
import Events from './components/events'
import WhyMICR from './components/whymicr'

import Reusecourse from './components/Reusecourse'

// Exam Pages
import RadiologyTech from './components/Exam/Radiologyt'
import RadiologyPhy from './components/Exam/Radiologyp'
import MICR2 from './components/Exam/micr2'
import Essential from './components/Exam/essential'
import Viva from './components/Exam/viva'

// Old app pages
import HomeOld from './pages/CourseHome'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import ForgotPassword from './pages/ForgotPassword'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Dashboard from './pages/admin/Dashboard'
import Courses from './pages/admin/Courses'
import AllCouses from './pages/AllCouses'
import AddCourses from './pages/admin/AddCourses'
import CreateCourse from './pages/admin/CreateCourse'
import CreateLecture from './pages/admin/CreateLecture'
import EditLecture from './pages/admin/EditLecture'
import ViewCourse from './pages/ViewCourse'
import EnrolledCourse from './pages/EnrolledCourse'
import ViewLecture from './pages/ViewLecture'
import SearchWithAi from './pages/SearchWithAi'

// Custom Hooks
import getCurrentUser from './customHooks/getCurrentUser'
import getCouseData from './customHooks/getCouseData'
import getCreatorCourseData from './customHooks/getCreatorCourseData'
import getAllReviews from './customHooks/getAllReviews'

// Backend URL
export const serverUrl = "https://micr-fnt-back.onrender.com"

function App() {
  const { userData } = useSelector(state => state.user)
  const location = useLocation()

  // Load data
  getCurrentUser()
  getCouseData()
  getCreatorCourseData()
  getAllReviews()

  // Paths where Navbar should be hidden
  const hideNavbarPaths = [
    "/login",
    "/signup",
    "/forgotpassword",
    "/profile",
    "/allcourses",
    "/editprofile",
    "/enrolledcourses",
    "/searchwithai",
    "/dashboard",
    "/courses-admin",
    "/createcourses",
    "/coursehome",
    "/courses",
    "/CourseHome",
  ]

  // Check if current path starts with these
  const hideNavbar = hideNavbarPaths.some(path => location.pathname.startsWith(path)) ||
    location.pathname.startsWith("/viewcourse/") ||
    location.pathname.startsWith("/viewlecture/") ||
    location.pathname.startsWith("/addcourses/") ||
    location.pathname.startsWith("/createlecture/") ||
    location.pathname.startsWith("/editlecture/")

  return (
    <AuthProvider>
      <ToastContainer />
      <ScrollToTop />

      {!hideNavbar && <Navbar />}

      <Routes>
        {/* -------- New Public Routes -------- */}
        <Route path="/" element={<HomeNew />} />
        <Route path="/about" element={<About />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/events" element={<Events />} />
        <Route path="/whymicr" element={<WhyMICR />} />

        <Route path="/reusecourse" element={<Reusecourse />} />

        {/* Exam Routes */}
        <Route path="/radiologyt" element={<RadiologyTech />} />
        <Route path="/radiologyp" element={<RadiologyPhy />} />
        <Route path="/micr2" element={<MICR2 />} />
        <Route path="/essential" element={<Essential />} />
        <Route path="/viva" element={<Viva />} />

        {/* -------- Old Auth / Course Routes -------- */}
        <Route path='/CourseHome' element={<HomeOld />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={!userData ? <SignUp /> : <Navigate to={"/"} />} />
        <Route path='/profile' element={userData ? <Profile /> : <Navigate to={"/signup"} />} />
        <Route path='/allcourses' element={userData ? <AllCouses /> : <Navigate to={"/signup"} />} />
        <Route path='/viewcourse/:courseId' element={userData ? <ViewCourse /> : <Navigate to={"/signup"} />} />
        <Route path='/editprofile' element={userData ? <EditProfile /> : <Navigate to={"/signup"} />} />
        <Route path='/enrolledcourses' element={userData ? <EnrolledCourse /> : <Navigate to={"/signup"} />} />
        <Route path='/viewlecture/:courseId' element={userData ? <ViewLecture /> : <Navigate to={"/signup"} />} />
        <Route path='/searchwithai' element={userData ? <SearchWithAi /> : <Navigate to={"/signup"} />} />
        <Route path='/dashboard' element={userData?.role === "educator" ? <Dashboard /> : <Navigate to={"/signup"} />} />
        <Route path='/courses-admin' element={userData?.role === "educator" ? <Courses /> : <Navigate to={"/signup"} />} />
        <Route path='/addcourses/:courseId' element={userData?.role === "educator" ? <AddCourses /> : <Navigate to={"/signup"} />} />
        <Route path='/createcourses' element={userData?.role === "educator" ? <CreateCourse /> : <Navigate to={"/signup"} />} />
        <Route path='/createlecture/:courseId' element={userData?.role === "educator" ? <CreateLecture /> : <Navigate to={"/signup"} />} />
        <Route path='/editlecture/:courseId/:lectureId' element={userData?.role === "educator" ? <EditLecture /> : <Navigate to={"/signup"} />} />
        <Route path='/forgotpassword' element={<ForgotPassword />} />
        <Route path='/courses' element={<Courses />} />
      </Routes>

      <Footer />
    </AuthProvider>
  )
}

export default App
