import axios from "axios";

/**
 * Configure axios defaults and interceptors for API calls
 */

// Set base URL for API calls
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "";

// Add request interceptor to include tenant information
axios.interceptors.request.use(
  (config) => {
    // Extract tenant slug from URL path (e.g., /encore/crm/login)
    const pathParts = window.location.pathname.split("/");
    const tenantSlug = pathParts[1]; // First segment after /

    // Only set tenant slug if it looks like a valid slug (not empty, not 'api', not standard routes)
    if (
      tenantSlug &&
      tenantSlug !== "api" &&
      tenantSlug !== "wizard" &&
      !tenantSlug.startsWith("client") &&
      !tenantSlug.startsWith("admin")
    ) {
      config.headers["x-tenant-slug"] = tenantSlug;
      console.log("🔑 Setting tenant header:", tenantSlug);
    }

    // Also check subdomain for production (e.g., encore.mortagex.com)
    const hostname = window.location.hostname;
    const parts = hostname.split(".");
    if (
      parts.length >= 3 &&
      parts[0] !== "www" &&
      !config.headers["x-tenant-slug"]
    ) {
      config.headers["x-tenant-slug"] = parts[0];
      console.log("🔑 Setting tenant from subdomain:", parts[0]);
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add response interceptor for error handling
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle specific error cases
    if (error.response?.status === 401) {
      // Unauthorized - clear auth tokens
      localStorage.removeItem("client_session_token");
      localStorage.removeItem("broker_session");
    }

    return Promise.reject(error);
  },
);

export default axios;
