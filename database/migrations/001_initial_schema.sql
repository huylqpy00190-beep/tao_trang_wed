BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE tenants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','suspended','deleted')),
  environment text NOT NULL DEFAULT 'production' CHECK (environment IN ('production','sandbox')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_tenants_status ON tenants(status);

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  display_name text NOT NULL,
  password_hash text,
  status text NOT NULL DEFAULT 'invited' CHECK(status IN ('invited','active','disabled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_users_status ON users(status);

CREATE TABLE roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid REFERENCES tenants(id) ON DELETE CASCADE,
  key text NOT NULL,
  name text NOT NULL,
  is_system boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE NULLS NOT DISTINCT (tenant_id,key),
  UNIQUE (tenant_id,id)
);
CREATE INDEX idx_roles_tenant_id ON roles(tenant_id);

CREATE TABLE permissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT ''
);
CREATE TABLE role_permissions (
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  role_id uuid NOT NULL,
  permission_id uuid NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
  PRIMARY KEY (tenant_id,role_id,permission_id),
  FOREIGN KEY (tenant_id,role_id) REFERENCES roles(tenant_id,id) ON DELETE CASCADE
);
CREATE INDEX idx_role_permissions_tenant_id ON role_permissions(tenant_id);

CREATE TABLE tenant_members (
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'active' CHECK(status IN ('invited','active','disabled')),
  joined_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY(tenant_id,user_id)
);
CREATE INDEX idx_tenant_members_user_id ON tenant_members(user_id);
CREATE INDEX idx_tenant_members_status ON tenant_members(status);

CREATE TABLE member_roles (
  tenant_id uuid NOT NULL,
  user_id uuid NOT NULL,
  role_id uuid NOT NULL,
  PRIMARY KEY(tenant_id,user_id,role_id),
  FOREIGN KEY(tenant_id,user_id) REFERENCES tenant_members(tenant_id,user_id) ON DELETE CASCADE,
  FOREIGN KEY(tenant_id,role_id) REFERENCES roles(tenant_id,id) ON DELETE CASCADE
);

CREATE TABLE business_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL UNIQUE REFERENCES tenants(id) ON DELETE CASCADE,
  legal_name text,
  display_name text NOT NULL,
  industry text NOT NULL CHECK(industry IN ('restaurant','beauty_salon','market','pos_tech','business','design_coding')),
  phone text,
  email text,
  address jsonb NOT NULL DEFAULT '{}'::jsonb,
  timezone text NOT NULL DEFAULT 'Asia/Ho_Chi_Minh',
  brand jsonb NOT NULL DEFAULT '{}'::jsonb,
  services_legal jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_business_profiles_tenant_id ON business_profiles(tenant_id);
CREATE INDEX idx_business_profiles_industry ON business_profiles(industry);

CREATE TABLE opening_hours (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  weekday smallint NOT NULL CHECK(weekday BETWEEN 0 AND 6),
  opens_at time,
  closes_at time,
  is_closed boolean NOT NULL DEFAULT false,
  CHECK(is_closed OR (opens_at IS NOT NULL AND closes_at IS NOT NULL AND opens_at < closes_at)),
  UNIQUE(tenant_id,weekday)
);
CREATE INDEX idx_opening_hours_tenant_id ON opening_hours(tenant_id);

CREATE TABLE sites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','suspended','archived')),
  environment text NOT NULL DEFAULT 'production' CHECK(environment IN ('production','sandbox')),
  settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  published_version_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(tenant_id,id),
  UNIQUE(tenant_id,slug)
);
CREATE INDEX idx_sites_tenant_id ON sites(tenant_id);
CREATE INDEX idx_sites_slug ON sites(slug);
CREATE INDEX idx_sites_status ON sites(status);
CREATE INDEX idx_sites_environment ON sites(tenant_id,environment);

CREATE TABLE pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  title text NOT NULL,
  slug text NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','archived')),
  is_home boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  seo jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE,
  UNIQUE(tenant_id,site_id,id),
  UNIQUE(tenant_id,site_id,slug)
);
CREATE INDEX idx_pages_tenant_id ON pages(tenant_id);
CREATE INDEX idx_pages_slug ON pages(tenant_id,site_id,slug);
CREATE INDEX idx_pages_status ON pages(tenant_id,status);
CREATE UNIQUE INDEX idx_pages_one_home ON pages(site_id) WHERE is_home;

CREATE TABLE page_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  page_id uuid NOT NULL,
  version_number integer NOT NULL CHECK(version_number > 0),
  state text NOT NULL CHECK(state IN ('draft','published','archived')),
  schema_version integer NOT NULL DEFAULT 1,
  document jsonb NOT NULL,
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id,page_id) REFERENCES pages(tenant_id,site_id,id) ON DELETE CASCADE,
  UNIQUE(tenant_id,page_id,version_number),
  UNIQUE(tenant_id,site_id,id)
);
CREATE INDEX idx_page_versions_tenant_id ON page_versions(tenant_id);
CREATE INDEX idx_page_versions_status ON page_versions(tenant_id,state);
CREATE INDEX idx_page_versions_page_created ON page_versions(page_id,created_at DESC);
ALTER TABLE sites ADD CONSTRAINT fk_sites_published_version
  FOREIGN KEY(tenant_id,id,published_version_id)
  REFERENCES page_versions(tenant_id,site_id,id) DEFERRABLE INITIALLY DEFERRED;

CREATE TABLE publish_histories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  page_id uuid,
  version_id uuid NOT NULL,
  actor_user_id uuid REFERENCES users(id) ON DELETE SET NULL,
  status text NOT NULL CHECK(status IN ('queued','succeeded','failed')),
  message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE,
  FOREIGN KEY(tenant_id,site_id,version_id) REFERENCES page_versions(tenant_id,site_id,id)
);
CREATE INDEX idx_publish_histories_tenant_id ON publish_histories(tenant_id);
CREATE INDEX idx_publish_histories_status ON publish_histories(tenant_id,status);

CREATE TABLE templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid REFERENCES tenants(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text NOT NULL,
  industry text NOT NULL,
  appearance text NOT NULL DEFAULT 'light' CHECK(appearance IN ('light','dark')),
  document jsonb NOT NULL,
  is_system boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'active' CHECK(status IN ('active','archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE NULLS NOT DISTINCT(tenant_id,slug)
);
CREATE INDEX idx_templates_tenant_id ON templates(tenant_id);
CREATE INDEX idx_templates_slug ON templates(slug);
CREATE INDEX idx_templates_status ON templates(status);
CREATE INDEX idx_templates_industry ON templates(industry);

CREATE TABLE media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  site_id uuid,
  folder_id uuid,
  name text NOT NULL,
  object_key text NOT NULL UNIQUE,
  mime_type text NOT NULL,
  size_bytes bigint NOT NULL CHECK(size_bytes >= 0),
  width integer,
  height integer,
  status text NOT NULL DEFAULT 'ready' CHECK(status IN ('uploading','ready','failed','deleted')),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE
);
CREATE INDEX idx_media_assets_tenant_id ON media_assets(tenant_id);
CREATE INDEX idx_media_assets_status ON media_assets(tenant_id,status);
CREATE INDEX idx_media_assets_site_id ON media_assets(tenant_id,site_id);

CREATE TABLE navigation_menus (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  name text NOT NULL,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  status text NOT NULL DEFAULT 'active' CHECK(status IN ('active','archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE
);
CREATE INDEX idx_navigation_menus_tenant_id ON navigation_menus(tenant_id);
CREATE INDEX idx_navigation_menus_status ON navigation_menus(tenant_id,status);

CREATE TABLE customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  email text,
  phone text,
  full_name text NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK(status IN ('active','blocked','archived')),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE,
  UNIQUE(tenant_id,site_id,id)
);
CREATE INDEX idx_customers_tenant_id ON customers(tenant_id);
CREATE INDEX idx_customers_status ON customers(tenant_id,status);
CREATE INDEX idx_customers_email ON customers(tenant_id,site_id,email);
CREATE INDEX idx_customers_phone ON customers(tenant_id,site_id,phone);

CREATE TABLE products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  name text NOT NULL,
  slug text NOT NULL,
  description text NOT NULL DEFAULT '',
  price_minor bigint NOT NULL CHECK(price_minor >= 0),
  currency char(3) NOT NULL DEFAULT 'VND',
  status text NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','active','out_of_stock','archived')),
  inventory_quantity integer,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE,
  UNIQUE(tenant_id,site_id,id),
  UNIQUE(tenant_id,site_id,slug)
);
CREATE INDEX idx_products_tenant_id ON products(tenant_id);
CREATE INDEX idx_products_slug ON products(tenant_id,site_id,slug);
CREATE INDEX idx_products_status ON products(tenant_id,status);

CREATE TABLE product_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  product_id uuid NOT NULL,
  name text NOT NULL,
  price_minor bigint NOT NULL CHECK(price_minor >= 0),
  currency char(3) NOT NULL DEFAULT 'VND',
  status text NOT NULL DEFAULT 'active' CHECK(status IN ('active','archived')),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  FOREIGN KEY(tenant_id,site_id,product_id) REFERENCES products(tenant_id,site_id,id) ON DELETE CASCADE
);
CREATE INDEX idx_product_packages_tenant_id ON product_packages(tenant_id);
CREATE INDEX idx_product_packages_status ON product_packages(tenant_id,status);

CREATE TABLE vouchers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  code text NOT NULL,
  discount_type text NOT NULL CHECK(discount_type IN ('fixed','percentage')),
  discount_value bigint NOT NULL CHECK(discount_value > 0),
  status text NOT NULL DEFAULT 'active' CHECK(status IN ('active','paused','expired','archived')),
  starts_at timestamptz,
  ends_at timestamptz,
  usage_limit integer,
  usage_count integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE,
  UNIQUE(tenant_id,site_id,code),
  CHECK(ends_at IS NULL OR starts_at IS NULL OR ends_at > starts_at)
);
CREATE INDEX idx_vouchers_tenant_id ON vouchers(tenant_id);
CREATE INDEX idx_vouchers_status ON vouchers(tenant_id,status);

CREATE TABLE orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  customer_id uuid,
  order_number text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','confirmed','paid','fulfilled','cancelled','refunded')),
  subtotal_minor bigint NOT NULL CHECK(subtotal_minor >= 0),
  total_minor bigint NOT NULL CHECK(total_minor >= 0),
  currency char(3) NOT NULL DEFAULT 'VND',
  customer_snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE,
  FOREIGN KEY(tenant_id,site_id,customer_id) REFERENCES customers(tenant_id,site_id,id) ON DELETE RESTRICT,
  UNIQUE(tenant_id,site_id,id),
  UNIQUE(tenant_id,site_id,order_number)
);
CREATE INDEX idx_orders_tenant_id ON orders(tenant_id);
CREATE INDEX idx_orders_status ON orders(tenant_id,status);
CREATE INDEX idx_orders_site_created ON orders(site_id,created_at DESC);

CREATE TABLE order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  order_id uuid NOT NULL,
  product_id uuid,
  product_name_snapshot text NOT NULL,
  quantity integer NOT NULL CHECK(quantity > 0),
  unit_price_minor bigint NOT NULL CHECK(unit_price_minor >= 0),
  line_total_minor bigint NOT NULL CHECK(line_total_minor >= 0),
  FOREIGN KEY(tenant_id,site_id,order_id) REFERENCES orders(tenant_id,site_id,id) ON DELETE CASCADE,
  FOREIGN KEY(tenant_id,site_id,product_id) REFERENCES products(tenant_id,site_id,id) ON DELETE RESTRICT
);
CREATE INDEX idx_order_items_tenant_id ON order_items(tenant_id);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);

CREATE TABLE bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  customer_id uuid,
  service_name text NOT NULL,
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','confirmed','completed','cancelled','no_show')),
  notes text,
  customer_snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE,
  FOREIGN KEY(tenant_id,site_id,customer_id) REFERENCES customers(tenant_id,site_id,id) ON DELETE RESTRICT,
  CHECK(ends_at > starts_at)
);
CREATE INDEX idx_bookings_tenant_id ON bookings(tenant_id);
CREATE INDEX idx_bookings_status ON bookings(tenant_id,status);
CREATE INDEX idx_bookings_schedule ON bookings(site_id,starts_at,ends_at);

CREATE TABLE domains (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  site_id uuid NOT NULL,
  hostname text NOT NULL UNIQUE,
  is_primary boolean NOT NULL DEFAULT false,
  verification_status text NOT NULL DEFAULT 'pending' CHECK(verification_status IN ('pending','verified','failed')),
  status text NOT NULL DEFAULT 'active' CHECK(status IN ('active','disabled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(tenant_id,site_id) REFERENCES sites(tenant_id,id) ON DELETE CASCADE
);
CREATE INDEX idx_domains_tenant_id ON domains(tenant_id);
CREATE INDEX idx_domains_status ON domains(tenant_id,status);
CREATE UNIQUE INDEX idx_domains_primary_per_site ON domains(site_id) WHERE is_primary;

INSERT INTO permissions(key,description) VALUES
 ('tenant.manage','Manage tenant and members'),
 ('site.manage','Create and edit websites'),
 ('content.publish','Publish website content'),
 ('commerce.manage','Manage products and orders'),
 ('booking.manage','Manage bookings'),
 ('analytics.read','View analytics')
ON CONFLICT(key) DO NOTHING;

INSERT INTO tenants(id,name,slug,status,environment)
VALUES('00000000-0000-4000-8000-000000000001','Studio Sandbox','studio-sandbox','active','sandbox')
ON CONFLICT(slug) DO NOTHING;

INSERT INTO roles(tenant_id,key,name,is_system)
SELECT t.id,r.key,r.name,true FROM tenants t
CROSS JOIN (VALUES ('admin','Quản trị viên'),('manager','Nhân viên phụ trách'),('owner','Chủ quán'),('customer','Khách')) AS r(key,name)
WHERE t.slug='studio-sandbox'
ON CONFLICT(tenant_id,key) DO NOTHING;

INSERT INTO role_permissions(tenant_id,role_id,permission_id)
SELECT r.tenant_id,r.id,p.id FROM roles r
JOIN permissions p ON p.key IN ('tenant.manage','site.manage','content.publish','commerce.manage','booking.manage','analytics.read')
WHERE r.key='admin' AND r.tenant_id=(SELECT id FROM tenants WHERE slug='studio-sandbox')
ON CONFLICT DO NOTHING;

INSERT INTO users(id,email,display_name,status)
VALUES('00000000-0000-4000-8000-000000000002','admin@studio-sandbox.local','Sandbox Admin','invited')
ON CONFLICT(email) DO NOTHING;
INSERT INTO tenant_members(tenant_id,user_id,status)
SELECT t.id,u.id,'invited' FROM tenants t CROSS JOIN users u
WHERE t.slug='studio-sandbox' AND u.email='admin@studio-sandbox.local'
ON CONFLICT DO NOTHING;
INSERT INTO member_roles(tenant_id,user_id,role_id)
SELECT t.id,u.id,r.id FROM tenants t,users u,roles r
WHERE t.slug='studio-sandbox' AND u.email='admin@studio-sandbox.local'
AND r.tenant_id=t.id AND r.key='admin'
ON CONFLICT DO NOTHING;

INSERT INTO business_profiles(tenant_id,display_name,industry)
SELECT id,'Studio Sandbox','design_coding' FROM tenants WHERE slug='studio-sandbox'
ON CONFLICT(tenant_id) DO NOTHING;
INSERT INTO sites(tenant_id,name,slug,status,environment)
SELECT id,'Sandbox Website','sandbox','draft','sandbox' FROM tenants WHERE slug='studio-sandbox'
ON CONFLICT(tenant_id,slug) DO NOTHING;
INSERT INTO pages(tenant_id,site_id,title,slug,status,is_home)
SELECT s.tenant_id,s.id,'Trang trống','', 'draft',true
FROM sites s JOIN tenants t ON t.id=s.tenant_id WHERE t.slug='studio-sandbox'
ON CONFLICT(tenant_id,site_id,slug) DO NOTHING;

COMMIT;
