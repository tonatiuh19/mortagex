-- Migration: Update Encore Mortgage brand colors
-- Date: 2026-02-02
-- Description: Update Encore Mortgage tenant with accurate brand colors

-- Update Encore Mortgage tenant with brand colors
-- Primary Red Accent: #D32F2F (for buttons and CTAs)
-- Dark Navy/Charcoal: #222222 (header and title text)
-- Light Gray Background: #F9F9F9 (section backgrounds)
-- Link Blue: #0056B3 (secondary accent)

UPDATE tenants 
SET 
  primary_color = '#D32F2F',        -- Primary Red Accent (buttons, CTAs)
  secondary_color = '#0056B3',       -- Secondary Blue (links)
  accent_color = '#D32F2F',          -- Same as primary for consistency
  background_color = '#F9F9F9',      -- Light Gray Background
  text_color = '#222222'             -- Dark Navy/Charcoal Text
WHERE slug = 'encore';

-- Verify the update
SELECT 
  slug,
  name,
  primary_color,
  secondary_color,
  accent_color,
  background_color,
  text_color
FROM tenants
WHERE slug = 'encore';
