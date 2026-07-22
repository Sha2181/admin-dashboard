import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Dashboard from "../pages/Dashboard/Dashboard";
import Vendors from "../pages/Vendors/Vendors";
import Services from "../pages/Services/Services";
import Orders from "../pages/Orders/Orders";
import Categories from "../pages/Categories/Categories";
import Cities from "../pages/Cities/Cities";
import Payments from "../pages/Payments/Payments";
import Reports from "../pages/Reports/Reports";
import Login from "../pages/Login/Login";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page (Without Sidebar & Navbar) */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route
          path="/"
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
        />

        {/* Vendors */}
        <Route
          path="/vendors"
          element={
            <MainLayout>
              <Vendors />
            </MainLayout>
          }
        />

        {/* Services */}
        <Route
          path="/services"
          element={
            <MainLayout>
              <Services />
            </MainLayout>
          }
        />

        {/* Orders */}
        <Route
          path="/orders"
          element={
            <MainLayout>
              <Orders />
            </MainLayout>
          }
        />

        {/* Categories */}
        <Route
          path="/categories"
          element={
            <MainLayout>
              <Categories />
            </MainLayout>
          }
        />

        {/* Cities */}
        <Route
          path="/cities"
          element={
            <MainLayout>
              <Cities />
            </MainLayout>
          }
        />

        {/* Payments */}
        <Route
          path="/payments"
          element={
            <MainLayout>
              <Payments />
            </MainLayout>
          }
        />

        {/* Reports */}
        <Route
          path="/reports"
          element={
            <MainLayout>
              <Reports />
            </MainLayout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;