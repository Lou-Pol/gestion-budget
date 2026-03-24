import React, { type JSX } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "../contexts/AuthContext";

import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignUpPage";
import DepensesPage from "../pages/DepensesPage";

// 👉 IMPORTS DES NOUVELLES PAGES
import FormulaireDepensePage from "../pages/FormulaireDepensePage";
import DepenseDetailPage from "../pages/DepenseDetailPage";

import "./index.css";
import "./App.css";

// Route privée
function PrivateRoute({ children }: { children: JSX.Element }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route
            path="/"
            element={
              <PrivateRoute>
                <DepensesPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/depenses/nouvelle"
            element={
              <PrivateRoute>
                <FormulaireDepensePage />
              </PrivateRoute>
            }
          />

          <Route
            path="/depenses/:id"
            element={
              <PrivateRoute>
                <DepenseDetailPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);