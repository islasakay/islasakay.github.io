import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LoadingProvider } from './contexts/LoadingContext';
import { CookieConsentProvider } from './contexts/CookieConsentContext';
import { StoreProvider } from './stores/RootStore';
import { ErrorBoundary } from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';
import { Toaster } from './components/ui/toaster';
import { CookieConsentBanner } from './components/CookieConsentBanner';

import HomePage from './pages/public/HomePage';
import LoginPage from './pages/public/LoginPage';
import NotFoundPage from './pages/public/NotFoundPage';

import DashboardPage from './pages/DashboardPage';

import BoatOperatorsPage from './pages/users/BoatOperatorsPage';
import AdminManagementPage from './pages/users/AdminManagementPage';

import RegisteredBoatsPage from './pages/location-boats/RegisteredBoatsPage';
import NonRegisteredBoatsPage from './pages/location-boats/NonRegisteredBoatsPage';
import CodingBoatsPage from './pages/location-boats/CodingBoatsPage';
import BancaSectionPage from './pages/location-boats/BancaSectionPage';
import CargoSectionPage from './pages/location-boats/CargoSectionPage';
import ClusterSectionPage from './pages/location-boats/ClusterSectionPage';
import BarangayPage from './pages/location-boats/BarangayPage';
import FareManagementPage from './pages/location-boats/FareManagementPage';

import PersonBookingsPage from './pages/bookings/PersonBookingsPage';
import CargoBookingsPage from './pages/bookings/CargoBookingsPage';

import RevenuePage from './pages/reports/RevenuePage';
import AdminReportsPage from './pages/reports/AdminReportsPage';
import BancaReportsPage from './pages/reports/BancaReportsPage';
import AnalyticsPage from './pages/reports/AnalyticsPage';

import PaymentVerificationPage from './pages/verification/PaymentVerificationPage';

import WeatherAlertsPage from './pages/notifications/WeatherAlertsPage';
import CoastGuardPage from './pages/notifications/CoastGuardPage';
import SystemUpdatesPage from './pages/notifications/SystemUpdatesPage';

import AccountSettingsPage from './pages/settings/AccountSettingsPage';
import SchedulesPage from './pages/settings/SchedulesPage';
import ContactPage from './pages/settings/ContactPage';
import AboutPage from './pages/settings/AboutPage';

function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <CookieConsentProvider>
        <Router>
          <AuthProvider>
            <LoadingProvider>
              <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          
          {/* Dashboard */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } />

          {/* Booking Management */}
          <Route path="/bookings/person" element={
            <ProtectedRoute>
              <PersonBookingsPage />
            </ProtectedRoute>
          } />
          <Route path="/bookings/cargo" element={
            <ProtectedRoute>
              <CargoBookingsPage />
            </ProtectedRoute>
          } />

          {/* Boat Management */}
          <Route path="/boats/registered" element={
            <ProtectedRoute>
              <RegisteredBoatsPage />
            </ProtectedRoute>
          } />
          <Route path="/boats/non-registered" element={
            <ProtectedRoute>
              <NonRegisteredBoatsPage />
            </ProtectedRoute>
          } />
          <Route path="/boats/coding" element={
            <ProtectedRoute>
              <CodingBoatsPage />
            </ProtectedRoute>
          } />

          {/* Vessel Sections */}
          <Route path="/vessels/banca" element={
            <ProtectedRoute>
              <BancaSectionPage />
            </ProtectedRoute>
          } />
          <Route path="/vessels/cargo" element={
            <ProtectedRoute>
              <CargoSectionPage />
            </ProtectedRoute>
          } />
          <Route path="/vessels/cluster" element={
            <ProtectedRoute>
              <ClusterSectionPage />
            </ProtectedRoute>
          } />

          {/* Location Management */}
          <Route path="/location/barangay" element={
            <ProtectedRoute>
              <BarangayPage />
            </ProtectedRoute>
          } />
          <Route path="/location/fare" element={
            <ProtectedRoute>
              <FareManagementPage />
            </ProtectedRoute>
          } />

          {/* User Management */}
          <Route path="/users/operators" element={
            <ProtectedRoute>
              <BoatOperatorsPage />
            </ProtectedRoute>
          } />
          <Route path="/admin-management" element={
            <ProtectedRoute requiredRole="super_admin">
              <AdminManagementPage />
            </ProtectedRoute>
          } />

          {/* Payment & Reports */}
          <Route path="/payment-verification" element={
            <ProtectedRoute>
              <PaymentVerificationPage />
            </ProtectedRoute>
          } />
          <Route path="/reports/revenue" element={
            <ProtectedRoute>
              <RevenuePage />
            </ProtectedRoute>
          } />
          <Route path="/reports/admin" element={
            <ProtectedRoute>
              <AdminReportsPage />
            </ProtectedRoute>
          } />
          <Route path="/reports/banca" element={
            <ProtectedRoute>
              <BancaReportsPage />
            </ProtectedRoute>
          } />
          <Route path="/reports/analytics" element={
            <ProtectedRoute>
              <AnalyticsPage />
            </ProtectedRoute>
          } />

          {/* Notifications */}
          <Route path="/notifications/weather" element={
            <ProtectedRoute>
              <WeatherAlertsPage />
            </ProtectedRoute>
          } />
          <Route path="/notifications/coast-guard" element={
            <ProtectedRoute>
              <CoastGuardPage />
            </ProtectedRoute>
          } />
          <Route path="/notifications/system" element={
            <ProtectedRoute>
              <SystemUpdatesPage />
            </ProtectedRoute>
          } />

          {/* Settings */}
          <Route path="/settings/account" element={
            <ProtectedRoute>
              <AccountSettingsPage />
            </ProtectedRoute>
          } />
          <Route path="/settings/schedules" element={
            <ProtectedRoute>
              <SchedulesPage />
            </ProtectedRoute>
          } />
          <Route path="/settings/contact" element={
            <ProtectedRoute>
              <ContactPage />
            </ProtectedRoute>
          } />
          <Route path="/settings/about" element={
            <ProtectedRoute>
              <AboutPage />
            </ProtectedRoute>
          } />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Toaster />
        <CookieConsentBanner />
        </LoadingProvider>
      </AuthProvider>
    </Router>
    </CookieConsentProvider>
    </StoreProvider>
    </ErrorBoundary>
  );
}

export default App;