// src/components/ProtectedRoute.js
// Componente ProtectedRoute que protege rutas según autenticación y rol

import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const raw = localStorage.getItem("app_current_user");
  const user = raw ? JSON.parse(raw) : null;

  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
}