-- Migration: Update email unique constraints for multi-tenant support
-- Date: 2026-02-02
-- Description: Change UNIQUE constraint on email to composite (tenant_id, email) for brokers and clients
--              This allows the same email to exist across different tenants

-- Update brokers table
ALTER TABLE `brokers`
  DROP INDEX `email`,
  ADD UNIQUE KEY `unique_tenant_email` (`tenant_id`, `email`);

-- Update clients table  
ALTER TABLE `clients`
  DROP INDEX `email`,
  ADD UNIQUE KEY `unique_tenant_email` (`tenant_id`, `email`);
