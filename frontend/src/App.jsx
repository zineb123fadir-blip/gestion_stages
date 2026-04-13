import { Routes, Route } from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./Navbar";
import Home from "./Home";
import Register from "./Register";
import Login from "./Login";
import ForgotPassword from "./ForgotPassword";
import Stages from "./Stages";
import Dashboard from "./Dashboard";
import MesCandidatures from "./MesCandidatures";
import CandidaturesEntreprise from "./CandidaturesEntreprise";
import AddStage from "./AddStage";
import ProtectedRoute from "./ProtectedRoute";
import Orientation from "./Orientation";
import PostulerStage from "./PostulerStage";
import Profile from "./Profile";
import ResetPassword from "./ResetPassword";

export default function App() {
  return (
    <>
      <Navbar />

      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route
          path="/orientation"
          element={
            <ProtectedRoute role="stagiaire">
              <Orientation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/stages"
          element={
            <ProtectedRoute role="stagiaire">
              <Stages />
            </ProtectedRoute>
          }
        />

        <Route
          path="/postuler/:id"
          element={
            <ProtectedRoute role="stagiaire">
              <PostulerStage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mes-candidatures"
          element={
            <ProtectedRoute role="stagiaire">
              <MesCandidatures />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-stage"
          element={
            <ProtectedRoute role="entreprise">
              <AddStage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/candidatures"
          element={
            <ProtectedRoute role="entreprise">
              <CandidaturesEntreprise />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}