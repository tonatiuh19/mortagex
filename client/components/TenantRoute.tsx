import { useEffect } from "react";
import { useParams, Navigate, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchTenantConfig } from "@/store/slices/tenantSlice";

interface TenantRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  routeType?: "crm" | "portal"; // Specify which type of route this is
}

/**
 * TenantRoute - Handles tenant-specific routing with domain and slug support
 *
 * Production Usage (domain-based):
 * - client1.com/crm/login - Login page for Client 1
 * - client2.com/crm/dashboard - Dashboard for Client 2 (requires auth)
 * - Domain is automatically detected from window.location.hostname
 *
 * Development/Testing Usage (slug-based):
 * - /encore/crm/login - Login page for Encore tenant
 * - /encore/crm/dashboard - Dashboard (requires auth)
 *
 * Security:
 * - Direct /crm access is blocked - must use domain or slug
 * - In production, domain determines tenant automatically
 * - Slug-based routing only works for development/testing
 */
const TenantRoute: React.FC<TenantRouteProps> = ({
  children,
  requireAuth = false,
  routeType = "crm", // Default to CRM for backward compatibility
}) => {
  const { tenantSlug } = useParams<{ tenantSlug: string }>();
  const location = useLocation();
  const dispatch = useAppDispatch();

  // Check authentication based on route type
  const isBrokerAuthenticated = useAppSelector(
    (state) => state.brokerAuth.isAuthenticated,
  );
  const isClientAuthenticated = useAppSelector(
    (state) => state.clientAuth.isAuthenticated,
  );

  const isAuthenticated =
    routeType === "portal" ? isClientAuthenticated : isBrokerAuthenticated;

  const { tenant, loading, error } = useAppSelector((state) => state.tenant);

  // Block direct /crm or /portal access without tenant context
  const isDirectAccess =
    (location.pathname.startsWith("/crm") ||
      location.pathname.startsWith("/portal")) &&
    !tenantSlug;

  useEffect(() => {
    // Don't fetch if direct access (will redirect anyway)
    if (isDirectAccess) return;

    if (tenantSlug && !tenant && !loading && !error) {
      console.log("Fetching tenant config for:", tenantSlug);
      dispatch(fetchTenantConfig(tenantSlug));
    }
  }, [tenantSlug, tenant, loading, error, dispatch, isDirectAccess]);

  console.log("TenantRoute state:", {
    tenantSlug,
    tenant,
    loading,
    error,
    isAuthenticated,
    requireAuth,
    routeType,
    isDirectAccess,
  });

  // Block direct access - redirect to Mortagex home
  if (isDirectAccess) {
    console.warn(`Direct /${routeType} access blocked - redirecting to home`);
    return <Navigate to="/" replace />;
  }

  // Loading state - wait for tenant config to load
  if (loading || (tenantSlug && !tenant && !error)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
          <p className="text-muted-foreground">
            Loading tenant configuration...
          </p>
        </div>
      </div>
    );
  }

  // Error state - tenant not found or invalid
  if (error || !tenant) {
    console.error("Tenant error or not found:", error);
    return <Navigate to="/" replace />;
  }

  // Auth check - redirect to appropriate login based on route type
  if (requireAuth && !isAuthenticated) {
    const loginPath =
      routeType === "portal"
        ? `/${tenantSlug}/portal/login`
        : `/${tenantSlug}/crm/login`;
    console.log(`Not authenticated, redirecting to ${loginPath}`);
    return <Navigate to={loginPath} replace />;
  }

  console.log("Rendering children with tenant:", tenant);
  return <>{children}</>;
};

export default TenantRoute;
