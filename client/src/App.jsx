import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Session from "./pages/Session.jsx";
import EditSession from "./pages/EditSession.jsx"; 
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Navbar from "./components/Navbar.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/sessions"
          element={
            <ProtectedRoute>
              <Session />
            </ProtectedRoute>
          }
        />

       
        <Route
          path="/sessions/edit/:id"
          element={
            <ProtectedRoute>
              <EditSession />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}