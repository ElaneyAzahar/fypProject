import { BrowserRouter, Routes, Route } from "react-router-dom";
import { globalCss } from "./pages/Theme";

import Navbar from "./components/navbar/Navbar";
import HomePage from "./pages/HomePage";
import SpecialistsPage from "./pages/SpecialistsPage";
import AssessmentPage from "./pages/Assessment/AssessmentPage";
import EducationPage from "./pages/EducationPage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import SpecialistDashboardPage from "./pages/SpecialistDashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      {/* ── Inject MyHeart360 design system CSS once, globally ── */}
      <style>{globalCss}</style>

      <BrowserRouter>
        {token && <Navbar />}

        <Routes>
          {/* Public routes */}
          <Route path="/"            element={<HomePage />} />
          <Route path="/login"       element={<LoginPage />} />
          <Route path="/register"    element={<RegisterPage />} />
          <Route path="/specialists" element={<SpecialistsPage />} />
          <Route path="/assessment"  element={<AssessmentPage />} />
          <Route path="/education"   element={<EducationPage />} />
          <Route path="/dashboard"   element={<DashboardPage />} />

          {/* Protected routes */}
          <Route
            path="/dashboard/user"
            element={
              <ProtectedRoute allowedRole="user">
                <UserDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/specialist"
            element={
              <ProtectedRoute allowedRole="specialist">
                <SpecialistDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/admin"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;