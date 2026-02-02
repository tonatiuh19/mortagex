-- =====================================================
-- Multi-Tenancy Migration
-- Adds tenant support to all tables and creates tenant customization
-- =====================================================

-- Create tenants table for multi-tenancy
CREATE TABLE `tenants` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'URL-friendly identifier (e.g., encore, acme)',
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'Display name of tenant',
  `domain` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'Custom domain (optional)',
  `status` enum('active','inactive','suspended') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'active',
  `is_default` tinyint(1) DEFAULT '0' COMMENT 'Default tenant for root domain access',
  
  -- Branding & Customization
  `logo_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `favicon_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `primary_color` varchar(7) COLLATE utf8mb4_unicode_ci DEFAULT '#667eea' COMMENT 'Hex color code',
  `secondary_color` varchar(7) COLLATE utf8mb4_unicode_ci DEFAULT '#764ba2' COMMENT 'Hex color code',
  `accent_color` varchar(7) COLLATE utf8mb4_unicode_ci DEFAULT '#f59e0b' COMMENT 'Hex color code',
  `background_color` varchar(7) COLLATE utf8mb4_unicode_ci DEFAULT '#ffffff' COMMENT 'Hex color code',
  `text_color` varchar(7) COLLATE utf8mb4_unicode_ci DEFAULT '#1f2937' COMMENT 'Hex color code',
  
  -- Typography
  `font_family` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'Inter, sans-serif',
  `font_size_base` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '16px',
  `font_weight_normal` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '400',
  `font_weight_bold` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '600',
  
  -- UI Styling
  `border_radius` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '8px',
  `border_width` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '1px',
  `shadow_sm` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  `shadow_md` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  `shadow_lg` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  
  -- Contact & Business Info
  `company_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contact_email` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contact_phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci,
  
  -- Custom CSS/JS (for advanced customization)
  `custom_css` text COLLATE utf8mb4_unicode_ci,
  `custom_js` text COLLATE utf8mb4_unicode_ci,
  
  -- Metadata
  `settings` json DEFAULT NULL COMMENT 'Additional tenant-specific settings',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  UNIQUE KEY `domain` (`domain`),
  KEY `status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default tenant (Encore Mortgage)
INSERT INTO `tenants` (
  `slug`, 
  `name`, 
  `is_default`, 
  `primary_color`, 
  `secondary_color`,
  `accent_color`,
  `company_name`,
  `contact_email`
) VALUES (
  'encore',
  'Encore Mortgage',
  1,
  '#667eea',
  '#764ba2',
  '#f59e0b',
  'Encore Mortgage',
  'contact@encoremortgage.org'
);

-- =====================================================
-- Add tenant_id to all existing tables
-- =====================================================

-- Brokers
ALTER TABLE `brokers` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_brokers_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

-- Update existing brokers to default tenant
UPDATE `brokers` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Clients
ALTER TABLE `clients` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_clients_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `clients` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Loan Applications
ALTER TABLE `loan_applications` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_loan_applications_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `loan_applications` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Documents
ALTER TABLE `documents` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_documents_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `documents` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Tasks
ALTER TABLE `tasks` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_tasks_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `tasks` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Leads
ALTER TABLE `leads` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_leads_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `leads` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Campaigns
ALTER TABLE `campaigns` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_campaigns_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `campaigns` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Email Templates
ALTER TABLE `email_templates` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_email_templates_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `email_templates` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- SMS Templates
ALTER TABLE `sms_templates` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_sms_templates_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `sms_templates` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Audit Logs
ALTER TABLE `audit_logs` 
  ADD COLUMN `tenant_id` int(11) DEFAULT NULL AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_audit_logs_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE SET NULL;

UPDATE `audit_logs` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- System Settings
ALTER TABLE `system_settings` 
  ADD COLUMN `tenant_id` int(11) DEFAULT NULL AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_system_settings_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `system_settings` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Notifications
ALTER TABLE `notifications` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_notifications_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `notifications` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Communications
ALTER TABLE `communications` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_communications_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `communications` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Compliance Checklists
ALTER TABLE `compliance_checklists` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_compliance_checklists_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `compliance_checklists` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;

-- Application Status History
ALTER TABLE `application_status_history` 
  ADD COLUMN `tenant_id` int(11) NOT NULL DEFAULT 1 AFTER `id`,
  ADD KEY `tenant_id` (`tenant_id`),
  ADD CONSTRAINT `fk_application_status_history_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE;

UPDATE `application_status_history` SET `tenant_id` = 1 WHERE `tenant_id` = 0 OR `tenant_id` IS NULL;
