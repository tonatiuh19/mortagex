import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import BrokerLogin from "./pages/BrokerLogin";
import ClientLogin from "./pages/ClientLogin";
import ApplicationWizard from "./pages/ApplicationWizard";
import NotFound from "./pages/NotFound";
import AppLayout from "./components/layout/AppLayout";
import AdminLayout from "./components/layout/AdminLayout";
import ClientLayout from "./components/layout/ClientLayout";
import TenantRoute from "./components/TenantRoute";
import AdminDashboard from "./pages/admin/Dashboard";
import Pipeline from "./pages/admin/Pipeline";
import Clients from "./pages/admin/Clients";
import Tasks from "./pages/admin/Tasks";
import Marketing from "./pages/admin/Marketing";
import Documents from "./pages/admin/Documents";
import Settings from "./pages/admin/Settings";
import CommunicationTemplates from "./pages/admin/CommunicationTemplates";
import Reports from "./pages/admin/Reports";
import Compliance from "./pages/admin/Compliance";
import Notifications from "./pages/admin/Notifications";
import Brokers from "./pages/admin/Brokers";
import ClientDashboard from "./pages/client/Dashboard";
import ClientLoans from "./pages/client/Loans";
import ClientTasks from "./pages/client/Tasks";
import ClientProfile from "./pages/client/Profile";

const AppRoutes = () => (
  <Routes>
    {/* Mortagex Public Routes */}
    <Route
      path="/"
      element={
        <AppLayout showHeader={true} showFooter={true}>
          <Home />
        </AppLayout>
      }
    />

    {/* Tenant-specific CRM Routes */}
    {/* Example: /encore/crm/login, /encore/crm/dashboard */}
    <Route
      path="/:tenantSlug/crm/login"
      element={
        <TenantRoute requireAuth={false}>
          <AppLayout showHeader={false} showFooter={false}>
            <BrokerLogin />
          </AppLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/dashboard"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/pipeline"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Pipeline />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/clients"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Clients />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/tasks"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Tasks />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/marketing"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Marketing />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/documents"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Documents />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/communication-templates"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <CommunicationTemplates />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/reports"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Reports />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/compliance"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Compliance />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/notifications"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Notifications />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/brokers"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Brokers />
          </AdminLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/crm/settings"
      element={
        <TenantRoute requireAuth={true}>
          <AdminLayout>
            <Settings />
          </AdminLayout>
        </TenantRoute>
      }
    />

    {/* Legacy Admin Routes (keeping for backwards compatibility) */}
    <Route
      path="/admin"
      element={
        <AdminLayout>
          <AdminDashboard />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/pipeline"
      element={
        <AdminLayout>
          <Pipeline />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/clients"
      element={
        <AdminLayout>
          <Clients />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/tasks"
      element={
        <AdminLayout>
          <Tasks />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/marketing"
      element={
        <AdminLayout>
          <Marketing />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/documents"
      element={
        <AdminLayout>
          <Documents />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/communication-templates"
      element={
        <AdminLayout>
          <CommunicationTemplates />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/reports"
      element={
        <AdminLayout>
          <Reports />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/compliance"
      element={
        <AdminLayout>
          <Compliance />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/notifications"
      element={
        <AdminLayout>
          <Notifications />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/brokers"
      element={
        <AdminLayout>
          <Brokers />
        </AdminLayout>
      }
    />
    <Route
      path="/admin/settings"
      element={
        <AdminLayout>
          <Settings />
        </AdminLayout>
      }
    />

    {/* Client Portal Routes - Tenant-specific */}
    {/* Example: /encore/portal/login, /encore/portal/dashboard */}

    {/* Redirect /portal to /portal/dashboard */}
    <Route
      path="/:tenantSlug/portal"
      element={<Navigate to="dashboard" replace />}
    />

    <Route
      path="/:tenantSlug/portal/login"
      element={
        <TenantRoute requireAuth={false} routeType="portal">
          <AppLayout showHeader={false} showFooter={false}>
            <ClientLogin />
          </AppLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/portal/dashboard"
      element={
        <TenantRoute requireAuth={true} routeType="portal">
          <ClientLayout>
            <ClientDashboard />
          </ClientLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/portal/loans"
      element={
        <TenantRoute requireAuth={true} routeType="portal">
          <ClientLayout>
            <ClientLoans />
          </ClientLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/portal/tasks"
      element={
        <TenantRoute requireAuth={true} routeType="portal">
          <ClientLayout>
            <ClientTasks />
          </ClientLayout>
        </TenantRoute>
      }
    />

    <Route
      path="/:tenantSlug/portal/profile"
      element={
        <TenantRoute requireAuth={true} routeType="portal">
          <ClientLayout>
            <ClientProfile />
          </ClientLayout>
        </TenantRoute>
      }
    />

    {/* Legacy Routes - Redirect to tenant-specific */}
    <Route path="/portal/*" element={<NotFound />} />
    <Route path="/client-login" element={<NotFound />} />
    <Route
      path="/wizard"
      element={
        <AppLayout showHeader={false} showFooter={false}>
          <ApplicationWizard />
        </AppLayout>
      }
    />
    <Route
      path="/apply"
      element={
        <AppLayout showHeader={false} showFooter={false}>
          <ApplicationWizard />
        </AppLayout>
      }
    />

    {/* Catch-all 404 */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
