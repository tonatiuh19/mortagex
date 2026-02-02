-- Migration: Add example tenant domain configurations
-- Date: 2026-02-02
-- Description: Configure domain field for production multi-tenant routing
--              In production: client1.com/crm -> Tenant 1
--              In development: /encore/crm -> Tenant 1 (via slug)

-- Update Encore Mortgage with example domain (replace with actual production domain)
-- NOTE: Update this with your actual production domain before deployment
UPDATE tenants 
SET domain = 'encoremortgage.com'
WHERE slug = 'encore';

-- Verify the update
SELECT 
  id,
  slug,
  name,
  domain,
  status,
  is_default
FROM tenants 
WHERE slug = 'encore';

-- Production Routing Examples:
-- =============================
-- 1. encoremortgage.com/crm/login -> Loads Encore tenant via domain
-- 2. localhost:8080/encore/crm/login -> Loads Encore tenant via slug (dev only)
-- 3. Direct access to /crm/* -> BLOCKED (redirects to Mortagex home)
--
-- Security:
-- - Domain-based routing in production (automatic tenant detection)
-- - Slug-based routing only for development/testing
-- - No default tenant fallback in production
-- - All /crm routes require tenant context
