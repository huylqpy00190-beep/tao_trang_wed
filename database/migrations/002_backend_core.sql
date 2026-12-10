BEGIN;

CREATE TABLE refresh_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_refresh_sessions_user ON refresh_sessions(user_id,tenant_id);
CREATE INDEX idx_refresh_sessions_expiry ON refresh_sessions(expires_at);

CREATE TABLE media_folders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  site_id uuid,
  parent_id uuid,
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(tenant_id,id),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE,
  FOREIGN KEY(tenant_id,parent_id) REFERENCES media_folders(tenant_id,id) ON DELETE CASCADE,
  UNIQUE(tenant_id,site_id,parent_id,name)
);
ALTER TABLE media_assets
  ADD CONSTRAINT fk_media_assets_folder
  FOREIGN KEY(tenant_id,folder_id) REFERENCES media_folders(tenant_id,id) ON DELETE SET NULL (folder_id);
CREATE INDEX idx_media_folders_tenant_site ON media_folders(tenant_id,site_id);

COMMIT;
