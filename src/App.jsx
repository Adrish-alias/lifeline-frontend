import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Auth
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import HomeRedirect from "./HomeRedirect";

// Layouts
import DoctorLayout from "./layouts/DoctorLayout";
import ReferralLayout from "./layouts/ReferralLayout";
import AdminLayout from "./layouts/AdminLayout";
import GovLayout from "./layouts/GovLayout";

// Doctor pages
import CreateReferral from "./pages/doctor/CreateReferral";
import MyReferrals from "./pages/doctor/MyReferrals";

// Referral pages
import ReferralQueue from "./pages/referral/ReferralQueue";
import HospitalSearch from "./pages/referral/HospitalSearch";

// Admin pages
import CapacityManager from "./pages/admin/CapacityManager";
import IncomingRequests from "./pages/admin/IncomingRequests";
import AcceptedRequests from "./pages/admin/AcceptedRequests";
import RejectedRequests from "./pages/admin/RejectedRequests";

// Gov pages
import Analytics from "./pages/gov/Analytics";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          {/* ---------- Public Routes ---------- */}
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* ---------- Doctor Routes ---------- */}
          <Route
            path="/doctor"
            element={
              <ProtectedRoute allowedRoles={["doctor"]}>
                <DoctorLayout />
              </ProtectedRoute>
            }
          >
            <Route path="create" element={<CreateReferral />} />
            <Route path="my-referrals" element={<MyReferrals />} />
            <Route index element={<Navigate to="create" replace />} />
          </Route>

          {/* ---------- Referral Staff Routes ---------- */}
          <Route
            path="/referral"
            element={
              <ProtectedRoute allowedRoles={["referral_staff"]}>
                <ReferralLayout />
              </ProtectedRoute>
            }
          >
            <Route path="queue" element={<ReferralQueue />} />
            <Route path=":id/search" element={<HospitalSearch />} />
            <Route index element={<Navigate to="queue" replace />} />
          </Route>

          {/* ---------- Hospital Admin Routes ---------- */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="capacity" element={<CapacityManager />} />
            <Route path="requests" element={<IncomingRequests />} />
            <Route path="accepted" element={<AcceptedRequests />} />
            <Route path="rejected" element={<RejectedRequests />} />
            <Route index element={<Navigate to="requests" replace />} />
          </Route>

          {/* ---------- Government Routes ---------- */}
          <Route
            path="/gov"
            element={
              <ProtectedRoute allowedRoles={["gov"]}>
                <GovLayout />
              </ProtectedRoute>
            }
          >
            <Route path="analytics" element={<Analytics />} />
            <Route index element={<Navigate to="analytics" replace />} />
          </Route>

          {/* ---------- Fallbacks ---------- */}
          <Route path="/" element={<HomeRedirect />} />
          



        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
