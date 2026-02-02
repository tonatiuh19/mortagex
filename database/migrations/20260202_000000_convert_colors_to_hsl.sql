-- Migration: Convert tenant colors from hex to HSL format
-- Date: 2026-02-02
-- Description: Update Encore Mortgage tenant with HSL color values that work with Tailwind CSS

-- Update Encore Mortgage tenant with HSL values
-- Converting:
-- #667eea (primary) -> 230 75% 68%
-- #764ba2 (secondary) -> 268 36% 46%
-- #f59e0b (accent) -> 38 92% 50%
-- #ffffff (background) -> 0 0% 100%
-- #1f2937 (text) -> 220 26% 17%

UPDATE tenants 
SET 
  primary_color = '230 75% 68%',
  secondary_color = '268 36% 46%',
  accent_color = '38 92% 50%',
  background_color = '0 0% 100%',
  text_color = '220 26% 17%'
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
