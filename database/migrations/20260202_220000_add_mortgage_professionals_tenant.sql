-- Migration: Add The Mortgage Professionals tenant
-- Date: 2026-02-02
-- Description: Add new tenant for The Mortgage Professionals with domain themortgageprofessionals.net

INSERT INTO `tenants` (
  `slug`, 
  `name`, 
  `domain`, 
  `status`, 
  `is_default`, 
  `primary_color`, 
  `secondary_color`, 
  `accent_color`, 
  `background_color`, 
  `text_color`,
  `company_name`,
  `contact_email`
) VALUES (
  'themortgageprofessionals',
  'The Mortgage Professionals',
  'themortgageprofessionals.net',
  'active',
  0,
  '#1e40af', -- Professional blue
  '#3b82f6', -- Lighter blue
  '#f59e0b', -- Accent orange
  '#ffffff', -- White background
  '#1f2937', -- Dark text
  'The Mortgage Professionals',
  'contact@themortgageprofessionals.net'
);
