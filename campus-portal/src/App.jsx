import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Registration from "./pages/Registration";
import Companies from "./pages/Companies";
import CompanyDetails from "./pages/CompanyDetails";
import Positions from "./pages/Positions";
import JobDetails from "./pages/JobDetails";
import Confirmation from "./pages/Confirmation";
import PublicRoute from "./components/PublicRoute";
import PrivateRoute from "./components/PrivateRoute";
import CompaniesForYou from "./pages/CompaniesForYou";
import ApplyPage from "./pages/ApplyPage";
import AppliedCompanies from "./pages/AppliedCompanies";
import Profile from "./pages/profile";                  // ✅ new page
import UpdatePreferences from "./pages/update-preferences"; // ✅ new page

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Auth />
            </PublicRoute>
          }
        />

        {/* Protected / Private Routes */}
        <Route
          path="/registration"
          element={
            <PrivateRoute>
              <Registration />
            </PrivateRoute>
          }
        />
        <Route
          path="/companies-for-you"
          element={
            <PrivateRoute>
              <CompaniesForYou />
            </PrivateRoute>
          }
        />
        <Route
          path="/apply/:code"
          element={
            <PrivateRoute>
              <ApplyPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/applied"
          element={
            <PrivateRoute>
              <AppliedCompanies />
            </PrivateRoute>
          }
        />

        {/* Profile & Preferences */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route
          path="/update-preferences"
          element={
            <PrivateRoute>
              <UpdatePreferences />
            </PrivateRoute>
          }
        />

        {/* Public but dynamic company pages */}
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:code" element={<CompanyDetails />} />

        {/* Positions */}
        <Route path="/positions" element={<Positions />} />
        <Route path="/positions/:id" element={<JobDetails />} />

        {/* Confirmation - usually private */}
        <Route
          path="/confirmation"
          element={
            <PrivateRoute>
              <Confirmation />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
