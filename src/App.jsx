// App.jsx
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Guard from "./auth/Gaurd";
import CreatorDashboard from "./pages/CreatorDashboard";
import Signin from "./auth/Signin";
import Signup from "./auth/Signup";
import Home from "./pages/Home";
import Unauthorized from "./pages/Unauthorized";
import { AuthProvider } from "./auth/AuthProvider";
import Analytics from "./pages/Analytics"; // 👈 add this
import AudiencePoll from "./pages/AudiencePoll";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <>
      <ToastContainer newestOnTop position="top-right"/>
      <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/creator-dashboard"
            element={
              <Guard roles={["creator", "admin"]}>
                <CreatorDashboard />
              </Guard>
            }
          />

          {/* 👇 Protected Analytics route with poll id */}
          <Route
            path="/creator-dashboard/analytics/:id"
            element={
              <Guard roles={["creator", "admin"]}>
                <Analytics />
              </Guard>
            }
          />

          <Route path="/sign-in" element={<Signin />} />
          <Route path="/sign-up" element={<Signup />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/join/:code" element={<AudiencePoll />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </>
  );
}
