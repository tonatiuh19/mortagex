import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "@/lib/axios";
import type { GetTenantResponse, TenantCustomization } from "@shared/api";
import { hexToHSL, isValidHex } from "@/lib/colorUtils";

interface TenantState {
  tenant: TenantCustomization | null;
  loading: boolean;
  error: string | null;
}

const initialState: TenantState = {
  tenant: null,
  loading: false,
  error: null,
};

/**
 * Fetch tenant configuration from API
 * Automatically detects tenant from subdomain or uses default
 */
export const fetchTenantConfig = createAsyncThunk(
  "tenant/fetchConfig",
  async (tenantSlug?: string) => {
    const headers: Record<string, string> = {};

    // If tenant slug provided, send it in header
    if (tenantSlug) {
      headers["x-tenant-slug"] = tenantSlug;
    }

    const { data } = await axios.get<GetTenantResponse>("/api/tenant/config", {
      headers,
    });
    return data.tenant;
  },
);

const tenantSlice = createSlice({
  name: "tenant",
  initialState,
  reducers: {
    clearTenantError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTenantConfig.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTenantConfig.fulfilled, (state, action) => {
        state.loading = false;
        state.tenant = action.payload;
        state.error = null;

        // Apply theme to CSS variables
        if (action.payload) {
          applyTenantTheme(action.payload);
        }
      })
      .addCase(fetchTenantConfig.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.error.message || "Failed to load tenant configuration";
      });
  },
});

/**
 * Apply tenant theme to CSS variables
 */
function applyTenantTheme(tenant: TenantCustomization) {
  const root = document.documentElement;

  // Colors - Convert hex to HSL if needed
  const primaryHSL = isValidHex(tenant.primary_color)
    ? hexToHSL(tenant.primary_color)
    : tenant.primary_color;
  const secondaryHSL = isValidHex(tenant.secondary_color)
    ? hexToHSL(tenant.secondary_color)
    : tenant.secondary_color;
  const accentHSL = isValidHex(tenant.accent_color)
    ? hexToHSL(tenant.accent_color)
    : tenant.accent_color;
  const backgroundHSL = isValidHex(tenant.background_color)
    ? hexToHSL(tenant.background_color)
    : tenant.background_color;
  const foregroundHSL = isValidHex(tenant.text_color)
    ? hexToHSL(tenant.text_color)
    : tenant.text_color;

  console.log("🎨 Applying tenant theme:", {
    tenant: tenant.name,
    colors: {
      primary: `${tenant.primary_color} → ${primaryHSL}`,
      secondary: `${tenant.secondary_color} → ${secondaryHSL}`,
      accent: `${tenant.accent_color} → ${accentHSL}`,
      background: `${tenant.background_color} → ${backgroundHSL}`,
      foreground: `${tenant.text_color} → ${foregroundHSL}`,
    },
  });

  // Core theme colors
  root.style.setProperty("--primary", primaryHSL);
  root.style.setProperty("--primary-foreground", "0 0% 100%");
  root.style.setProperty("--secondary", secondaryHSL);
  root.style.setProperty("--secondary-foreground", "0 0% 100%");
  root.style.setProperty("--accent", accentHSL);
  root.style.setProperty("--accent-foreground", foregroundHSL);
  root.style.setProperty("--background", backgroundHSL);
  root.style.setProperty("--foreground", foregroundHSL);

  // Card colors (use background)
  root.style.setProperty("--card", backgroundHSL);
  root.style.setProperty("--card-foreground", foregroundHSL);

  // Popover colors
  root.style.setProperty("--popover", backgroundHSL);
  root.style.setProperty("--popover-foreground", foregroundHSL);

  // Sidebar colors (use primary for accent)
  root.style.setProperty("--sidebar-background", backgroundHSL);
  root.style.setProperty("--sidebar-foreground", foregroundHSL);
  root.style.setProperty("--sidebar-primary", primaryHSL);
  root.style.setProperty("--sidebar-primary-foreground", "0 0% 100%");
  root.style.setProperty("--sidebar-accent", primaryHSL);
  root.style.setProperty("--sidebar-accent-foreground", "0 0% 100%");
  root.style.setProperty("--sidebar-border", "0 0% 90%");
  root.style.setProperty("--sidebar-ring", primaryHSL);

  // Typography
  root.style.setProperty("--font-family", tenant.font_family);
  root.style.setProperty("--font-size-base", tenant.font_size_base);

  // Border radius
  root.style.setProperty("--radius", tenant.border_radius);

  // Apply custom CSS if provided
  if (tenant.custom_css) {
    const styleId = "tenant-custom-css";
    let styleElement = document.getElementById(styleId);

    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }

    styleElement.textContent = tenant.custom_css;
  }

  // Update favicon if provided
  if (tenant.favicon_url) {
    let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = tenant.favicon_url;
  }
}

export const { clearTenantError } = tenantSlice.actions;

// Selectors
export const selectTenant = (state: { tenant: TenantState }) =>
  state.tenant.tenant;
export const selectTenantLoading = (state: { tenant: TenantState }) =>
  state.tenant.loading;
export const selectTenantError = (state: { tenant: TenantState }) =>
  state.tenant.error;

export default tenantSlice.reducer;
