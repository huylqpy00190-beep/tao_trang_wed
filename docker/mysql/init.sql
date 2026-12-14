-- ============================================================================
-- Web Builder Platform — MySQL 8.0 Core Schema & Full Restaurant Seed Data
-- File: docker/mysql/init.sql
-- ============================================================================

SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- 1. Bảng Hồ sơ Doanh nghiệp (businesses)
CREATE TABLE IF NOT EXISTS businesses (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  industry VARCHAR(50) NOT NULL DEFAULT 'restaurant',
  email VARCHAR(255),
  phone VARCHAR(50),
  address TEXT,
  logo_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Bảng Cấu hình Website & Tên miền (websites)
CREATE TABLE IF NOT EXISTS websites (
  id VARCHAR(36) PRIMARY KEY,
  business_id VARCHAR(36) NOT NULL,
  name VARCHAR(255) NOT NULL DEFAULT 'Website chưa đặt tên',
  subdomain VARCHAR(100) UNIQUE NOT NULL,
  custom_domain VARCHAR(255) UNIQUE NULL,
  global_config JSON NOT NULL,
  thumbnail_url TEXT NULL,
  status ENUM('draft', 'published') DEFAULT 'draft',
  published_version VARCHAR(20) DEFAULT 'v1.0.0',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_websites_business_id (business_id),
  CONSTRAINT fk_websites_business
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Bảng Trang & Cây giao diện Normalized JSON AST (pages)
CREATE TABLE IF NOT EXISTS pages (
  id VARCHAR(36) PRIMARY KEY,
  website_id VARCHAR(36) NOT NULL,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL,
  nodes_json JSON NOT NULL,
  root_node_id VARCHAR(50) NOT NULL DEFAULT 'root',
  is_published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_website_slug (website_id, slug),
  CONSTRAINT fk_pages_website
    FOREIGN KEY (website_id) REFERENCES websites(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Bảng Quản lý Thư viện Ảnh & Tài nguyên (media_files)
CREATE TABLE IF NOT EXISTS media_files (
  id VARCHAR(36) PRIMARY KEY,
  business_id VARCHAR(36) NOT NULL,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50) DEFAULT 'general', -- restaurant, salon, business, general
  url TEXT NOT NULL,
  file_name VARCHAR(255) NULL,
  source_type ENUM('upload', 'url') DEFAULT 'upload',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_media_files_business_category (business_id, category),
  CONSTRAINT fk_media_files_business
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Bảng Kho Mẫu Giao Diện Website (templates)
CREATE TABLE IF NOT EXISTS templates (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  industry VARCHAR(50) NOT NULL,
  theme_mode ENUM('dark', 'light') DEFAULT 'dark',
  thumbnail_url TEXT,
  is_system BOOLEAN DEFAULT TRUE,
  global_config JSON NOT NULL,
  pages_json JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_templates_industry_system (industry, is_system)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- Seed Data: Trang Web Nhà Hàng Hoàn Chỉnh từ Header (01) đến Footer (09)
-- ============================================================================

INSERT IGNORE INTO businesses (id, name, industry, email, phone, address, logo_url)
VALUES (
  'biz-default',
  'La Maison Bistro',
  'restaurant',
  'contact@lamaison.vn',
  '0901 234 567',
  '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
  'https://placehold.co/160x48/0f172a/ffffff?text=La+Maison'
);

INSERT IGNORE INTO websites (id, business_id, name, subdomain, custom_domain, global_config, thumbnail_url, status, published_version)
VALUES (
  'web-default',
  'biz-default',
  'La Maison Bistro — Trang chính',
  'lamaison',
  NULL,
  JSON_OBJECT(
    'siteName', 'La Maison Bistro — Trang chính',
    'primaryColor', '#d97706',
    'secondaryColor', '#0f172a',
    'fontFamily', 'Inter',
    'themeMode', 'light',
    'introEffect', 'fade-up'
  ),
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
  'published',
  'v1.0.0'
);

INSERT IGNORE INTO pages (id, website_id, name, slug, root_node_id, is_published, nodes_json)
VALUES (
  'page-home-default',
  'web-default',
  'Home',
  '/',
  'root',
  TRUE,
  JSON_OBJECT(
    'root', JSON_OBJECT(
      'id', 'root',
      'type', 'Container',
      'parentId', NULL,
      'props', JSON_OBJECT('paddingY', 0, 'paddingX', 0, 'backgroundColor', '#ffffff'),
      'childrenIds', JSON_ARRAY(
        'node_nav_1',
        'node_hero_2',
        'node_menu_3',
        'node_highlight_4',
        'node_pricing_5',
        'node_mosaic_6',
        'node_reviews_7',
        'node_faq_8',
        'node_booking_9',
        'node_map_10',
        'node_news_11',
        'node_footer_12'
      )
    ),
    'node_nav_1', JSON_OBJECT(
      'id', 'node_nav_1',
      'parentId', 'root',
      'type', 'NavDoubleBar',
      'props', JSON_OBJECT(
        'brandName', '{{business.name}}',
        'logoUrl', '{{business.logo_url}}',
        'openHours', 'Mở cửa: 10:00 – 22:30 (T2 – CN)',
        'addressText', '{{business.address}}',
        'hotline', '{{business.phone}}',
        'ctaLabel', 'Đặt bàn ngay',
        'accentColor', '#d97706'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_hero_2', JSON_OBJECT(
      'id', 'node_hero_2',
      'parentId', 'root',
      'type', 'HeroSplit',
      'props', JSON_OBJECT(
        'badgeText', 'ẨM THỰC ĐƯƠNG ĐẠI · MICHELIN SELECTED',
        'title', 'Hương vị nguyên bản đánh thức mọi giác quan tại {{business.name}}',
        'subtitle', 'Từ nguyên liệu tươi tuyển chọn mỗi sáng đến ngọn lửa than hoa rực hồng tại {{business.address}}.',
        'primaryCta', 'Đặt bàn giữ chỗ',
        'secondaryCta', 'Xem thực đơn mùa mới',
        'featureImage', 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
        'ratingScore', '4.9 / 5.0',
        'ratingCaption', 'Hơn 2.400+ thực khách hài lòng',
        'backgroundColor', '#fffbeb',
        'accentColor', '#d97706',
        'paddingY', 72
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_menu_3', JSON_OBJECT(
      'id', 'node_menu_3',
      'parentId', 'root',
      'type', 'MenuGridCards',
      'props', JSON_OBJECT(
        'eyebrow', 'THỰC ĐƠN ĐẶC TRƯNG',
        'heading', 'Món Ngon Tuyển Chọn Bởi Bếp Trưởng {{business.name}}',
        'subheading', 'Chế biến tươi mới ngay khi gọi món với nguồn nguyên liệu chuẩn quốc tế.',
        'accentColor', '#d97706',
        'backgroundColor', '#ffffff'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_highlight_4', JSON_OBJECT(
      'id', 'node_highlight_4',
      'parentId', 'root',
      'type', 'HighlightFeatures3',
      'props', JSON_OBJECT(
        'heading', 'Điều Gì Làm Nên Khác Biệt Tại {{business.name}}?',
        'f1Title', 'Nguyên Liệu Tươi Tuyển Chọn',
        'f1Desc', 'Rau củ hữu cơ Đà Lạt thu hoạch trong ngày kết hợp hải sản và thịt bò nhập khẩu chính ngạch.',
        'f2Title', 'Bếp Trưởng 15 Năm Kinh Nghiệm',
        'f2Desc', 'Kỹ thuật chế biến chuẩn Âu – Á tinh tế, giữ trọn vị ngọt tự nhiên trong từng thớ thịt.',
        'f3Title', 'Hầm Rượu Vang & Phòng VIP',
        'f3Desc', 'Không gian riêng tư ấm cúng, Sommelier tư vấn rượu vang ghép cặp hoàn hảo cho buổi tiệc.',
        'accentColor', '#d97706',
        'backgroundColor', '#fffbeb'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_pricing_5', JSON_OBJECT(
      'id', 'node_pricing_5',
      'parentId', 'root',
      'type', 'PricingSetMenu3',
      'props', JSON_OBJECT(
        'heading', 'Thực Đơn Set Menu Trọn Gói Tại {{business.name}}',
        'subheading', 'Tiết kiệm tới 20% khi đặt trước Set Menu thiết kế cân bằng dinh dưỡng & hương vị.',
        'tier1Name', 'Business Lunch Set',
        'tier1Price', '350.000đ',
        'tier1Items', 'Súp nấm Truffle khai vị | Cá hồi Na Uy hoặc Mỳ Ý hải sản | Tráng miệng Panna Cotta',
        'tier2Name', 'Romantic Couple Set',
        'tier2Price', '1.290.000đ',
        'tier2Items', 'Hàu Pháp & Salad Burrata | Bò Wagyu + Sườn cừu nướng | 02 Ly vang đỏ Pháp | Hoa tươi bàn tiệc',
        'tier3Name', 'Chef Tasting Royal',
        'tier3Price', '1.890.000đ',
        'tier3Items', 'Thực đơn 7 món cao cấp | Tôm hùm đút lò & Wagyu MB9 | Ghép rượu vang Sommelier | Phòng VIP',
        'accentColor', '#d97706',
        'backgroundColor', '#f8fafc'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_mosaic_6', JSON_OBJECT(
      'id', 'node_mosaic_6',
      'parentId', 'root',
      'type', 'Mosaic5',
      'props', JSON_OBJECT(
        'heading', 'Không Gian & Nghệ Thuật Bài Trí Tại {{business.name}}',
        'subheading', 'Sự kết hợp hài hòa giữa ánh sáng ấm áp và kiến trúc châu Âu tinh tế.',
        'gap', 16,
        'borderRadius', 16,
        'rowHeight', 210,
        'backgroundColor', '#ffffff'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_reviews_7', JSON_OBJECT(
      'id', 'node_reviews_7',
      'parentId', 'root',
      'type', 'TrustTestimonials',
      'props', JSON_OBJECT(
        'heading', 'Thực Khách Nói Gì Về {{business.name}}?',
        'r1Name', 'Chị Ngọc Lan — Doanh nhân',
        'r1Text', 'Không gian cực kỳ sang trọng và ấm cúng. Món bò Wagyu nướng mềm tan, nhân viên tư vấn rượu vang rất tinh tế.',
        'r2Name', 'Anh Hoàng Nam — Food Reviewer',
        'r2Text', 'Một trong những nhà hàng chăm chút từ khai vị đến tráng miệng chuẩn mực nhất tại khu trung tâm.',
        'r3Name', 'Chị Thu Hà — Giám đốc Sự kiện',
        'r3Text', 'Công ty mình đặt phòng VIP 30 khách tại {{business.name}}, món ăn lên đều và nóng hổi khiến đối tác rất ấn tượng.',
        'accentColor', '#f59e0b',
        'backgroundColor', '#ffffff'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_faq_8', JSON_OBJECT(
      'id', 'node_faq_8',
      'parentId', 'root',
      'type', 'TrustFaqAccordion',
      'props', JSON_OBJECT(
        'heading', 'Câu Hỏi Thường Gặp Tại {{business.name}}',
        'q1', 'Nhà hàng có cần đặt bàn trước không?',
        'a1', 'Khung giờ tối và cuối tuần quý khách nên đặt trước qua {{business.phone}} tối thiểu 2 giờ.',
        'q2', 'Nhà hàng có phòng VIP riêng tư và bãi đỗ ô tô không?',
        'a2', 'Có 04 phòng VIP cách âm từ 6 – 40 khách cùng bãi đỗ ô tô ngay trước {{business.address}}.',
        'q3', 'Có phục vụ thực đơn chay hoặc điều chỉnh cho người dị ứng không?',
        'a3', 'Bếp trưởng luôn sẵn sàng điều chỉnh thực đơn chay và gia vị riêng theo yêu cầu.',
        'q4', 'Phí mang rượu vang từ bên ngoài tính như thế nào?',
        'a4', 'Miễn phí phục vụ rượu khi quý khách đặt từ 02 Set Menu trở lên.',
        'accentColor', '#d97706',
        'backgroundColor', '#f8fafc'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_booking_9', JSON_OBJECT(
      'id', 'node_booking_9',
      'parentId', 'root',
      'type', 'BookingTableForm',
      'props', JSON_OBJECT(
        'heading', 'Đặt Bàn Giữ Chỗ Tại {{business.name}}',
        'subheading', 'Điền thông tin để giữ bàn đẹp nhất hoặc gọi trực tiếp {{business.phone}}.',
        'submitLabel', 'Xác Nhận Đặt Bàn Ngay',
        'accentColor', '#d97706',
        'backgroundColor', '#fffbeb'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_map_10', JSON_OBJECT(
      'id', 'node_map_10',
      'parentId', 'root',
      'type', 'BookingSplitMap',
      'props', JSON_OBJECT(
        'heading', 'Ghé Thăm {{business.name}}',
        'address', '{{business.address}}',
        'phone', '{{business.phone}}',
        'email', '{{business.email}}',
        'weekdayHours', 'Thứ 2 – Thứ 6: 10:30 – 14:00 & 17:00 – 22:30',
        'weekendHours', 'Thứ 7 – Chủ Nhật: 10:00 – 23:00',
        'mapEmbedUrl', 'https://www.openstreetmap.org/export/embed.html?bbox=106.698%2C10.771%2C106.708%2C10.778&layer=mapnik',
        'accentColor', '#d97706',
        'backgroundColor', '#ffffff'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_news_11', JSON_OBJECT(
      'id', 'node_news_11',
      'parentId', 'root',
      'type', 'NewsEvents3',
      'props', JSON_OBJECT(
        'heading', 'Sự Kiện & Bản Tin Ẩm Thực Tại {{business.name}}',
        'accentColor', '#d97706',
        'backgroundColor', '#f8fafc'
      ),
      'childrenIds', JSON_ARRAY()
    ),
    'node_footer_12', JSON_OBJECT(
      'id', 'node_footer_12',
      'parentId', 'root',
      'type', 'FooterMultiColumn',
      'props', JSON_OBJECT(
        'brandName', '{{business.name}}',
        'aboutText', 'Điểm hẹn ẩm thực tinh tế cho những bữa tối lãng mạn, sum họp gia đình và tiếp đón đối tác.',
        'address', '{{business.address}}',
        'phone', '{{business.phone}}',
        'email', '{{business.email}}',
        'openHours', '10:00 – 22:30 (Tất cả các ngày trong tuần)',
        'copyright', '© 2026 {{business.name}}. Bảo lưu mọi quyền.',
        'backgroundColor', '#0f172a',
        'accentColor', '#f59e0b'
      ),
      'childrenIds', JSON_ARRAY()
    )
  )
);

-- Seed dữ liệu ảnh mẫu ban đầu cho bảng media_files
INSERT IGNORE INTO media_files (id, business_id, title, category, url, file_name, source_type)
VALUES
  ('media-seed-1', 'biz-default', 'Không gian Nhà hàng Bistro Ấm Cúng', 'restaurant', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80', NULL, 'url'),
  ('media-seed-2', 'biz-default', 'Thăn Ngoại Bò Wagyu Nướng Than Hoa', 'restaurant', 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80', NULL, 'url'),
  ('media-seed-3', 'biz-default', 'Quầy Rượu Vang & Cocktail Thủ Công', 'restaurant', 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80', NULL, 'url'),
  ('media-seed-4', 'biz-default', 'Không gian Salon & Spa Cao Cấp', 'salon', 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80', NULL, 'url'),
  ('media-seed-5', 'biz-default', 'Liệu Trình Chăm Sóc & Thư Giãn Spa', 'salon', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80', NULL, 'url'),
  ('media-seed-6', 'biz-default', 'Văn Phòng Doanh Nghiệp Hiện Đại', 'business', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80', NULL, 'url'),
  ('media-seed-7', 'biz-default', 'Họp Chiến Lược & Tư Vấn Đối Tác', 'business', 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80', NULL, 'url');

-- Seed 4 Mẫu Giao diện Hệ thống chuẩn (Nhà hàng Tông tối, Nhà hàng Tông sáng, Salon & Spa, Doanh nghiệp)
INSERT IGNORE INTO templates (id, name, description, industry, theme_mode, thumbnail_url, is_system, global_config, pages_json)
VALUES
  (
    'tpl-restaurant-bistro-dark',
    'Nhà hàng Bistro (Tông tối)',
    'Phong cách Fine Dining & Wine Bistro huyền bí với tông nền đen-xanh than kết hợp điểm nhấn vàng hổ phách sang trọng.',
    'restaurant',
    'dark',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    JSON_OBJECT('primaryColor', '#f59e0b', 'fontFamily', 'Georgia', 'themeMode', 'dark'),
    JSON_ARRAY(
      JSON_OBJECT(
        'name', 'Home',
        'slug', '/',
        'root_node_id', 'root',
        'nodes_json', JSON_OBJECT(
          'root', JSON_OBJECT('id', 'root', 'type', 'Container', 'props', JSON_OBJECT('backgroundColor', '#0f172a'), 'childrenIds', JSON_ARRAY('nav_1', 'hero_1', 'mosaic_1', 'footer_1')),
          'nav_1', JSON_OBJECT('id', 'nav_1', 'parentId', 'root', 'type', 'NavClassic', 'props', JSON_OBJECT('brandName', '{{business.name}}', 'logoUrl', '{{business.logo_url}}', 'ctaLabel', 'Đặt bàn: {{business.phone}}', 'backgroundColor', '#0f172a', 'textColor', '#f8fafc', 'accentColor', '#f59e0b'), 'childrenIds', JSON_ARRAY()),
          'hero_1', JSON_OBJECT('id', 'hero_1', 'parentId', 'root', 'type', 'HeroBanner', 'props', JSON_OBJECT('title', 'Đêm Tiệc Ánh Nến & Rượu Vang Tinh Tuyển Tại {{business.name}}', 'subtitle', 'Không gian Fine Dining sang trọng tại {{business.address}}.', 'backgroundImage', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80', 'overlayOpacity', 65, 'ctaText', 'Giữ bàn tối nay', 'ctaColor', '#f59e0b', 'paddingY', 120), 'childrenIds', JSON_ARRAY()),
          'mosaic_1', JSON_OBJECT('id', 'mosaic_1', 'parentId', 'root', 'type', 'Mosaic5', 'props', JSON_OBJECT('heading', 'Không Gian & Món Đặc Sản {{business.name}}', 'backgroundColor', '#111827', 'gap', 16, 'borderRadius', 18), 'childrenIds', JSON_ARRAY()),
          'footer_1', JSON_OBJECT('id', 'footer_1', 'parentId', 'root', 'type', 'FooterMultiColumn', 'props', JSON_OBJECT('brandName', '{{business.name}}', 'address', '{{business.address}}', 'phone', '{{business.phone}}', 'backgroundColor', '#020617', 'accentColor', '#f59e0b'), 'childrenIds', JSON_ARRAY())
        )
      )
    )
  ),
  (
    'tpl-restaurant-culinary-light',
    'Nhà hàng Ẩm thực (Tông sáng)',
    'Giao diện tươi sáng, ấm áp với nền kem thanh lịch, làm nổi bật hình ảnh món ăn rực rỡ và thực đơn gia đình.',
    'restaurant',
    'light',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    JSON_OBJECT('primaryColor', '#d97706', 'fontFamily', 'Inter', 'themeMode', 'light'),
    JSON_ARRAY(
      JSON_OBJECT(
        'name', 'Home',
        'slug', '/',
        'root_node_id', 'root',
        'nodes_json', JSON_OBJECT(
          'root', JSON_OBJECT('id', 'root', 'type', 'Container', 'props', JSON_OBJECT('backgroundColor', '#ffffff'), 'childrenIds', JSON_ARRAY('nav_1', 'hero_1', 'mosaic_1', 'footer_1')),
          'nav_1', JSON_OBJECT('id', 'nav_1', 'parentId', 'root', 'type', 'NavClassic', 'props', JSON_OBJECT('brandName', '{{business.name}}', 'logoUrl', '{{business.logo_url}}', 'ctaLabel', 'Gọi {{business.phone}}', 'backgroundColor', '#ffffff', 'textColor', '#0f172a', 'accentColor', '#d97706'), 'childrenIds', JSON_ARRAY()),
          'hero_1', JSON_OBJECT('id', 'hero_1', 'parentId', 'root', 'type', 'HeroBanner', 'props', JSON_OBJECT('title', 'Bữa Ngon Sum Họp Đậm Đà Hương Vị Tại {{business.name}}', 'subtitle', 'Nguyên liệu tươi sạch mỗi sớm mai tại {{business.address}}.', 'backgroundImage', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80', 'overlayOpacity', 45, 'ctaText', 'Xem thực đơn & Đặt bàn', 'ctaColor', '#d97706', 'paddingY', 112), 'childrenIds', JSON_ARRAY()),
          'mosaic_1', JSON_OBJECT('id', 'mosaic_1', 'parentId', 'root', 'type', 'Mosaic5', 'props', JSON_OBJECT('heading', 'Góc Sáng Xanh Mát & Bàn Tiệc {{business.name}}', 'backgroundColor', '#ffffff', 'gap', 16, 'borderRadius', 16), 'childrenIds', JSON_ARRAY()),
          'footer_1', JSON_OBJECT('id', 'footer_1', 'parentId', 'root', 'type', 'FooterDefault', 'props', JSON_OBJECT('copyright', '© 2026 {{business.name}} — {{business.address}} | {{business.phone}}', 'backgroundColor', '#0f172a'), 'childrenIds', JSON_ARRAY())
        )
      )
    )
  ),
  (
    'tpl-salon-spa-luxury',
    'Salon & Spa Cao cấp',
    'Thiết kế thanh nhã với sắc hồng phấn – trắng tinh khôi cho Hair Salon, Clinic & Wellness Spa.',
    'salon',
    'light',
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    JSON_OBJECT('primaryColor', '#db2777', 'fontFamily', 'Inter', 'themeMode', 'light'),
    JSON_ARRAY(
      JSON_OBJECT(
        'name', 'Home',
        'slug', '/',
        'root_node_id', 'root',
        'nodes_json', JSON_OBJECT(
          'root', JSON_OBJECT('id', 'root', 'type', 'Container', 'props', JSON_OBJECT('backgroundColor', '#ffffff'), 'childrenIds', JSON_ARRAY('nav_1', 'hero_1', 'mosaic_1', 'footer_1')),
          'nav_1', JSON_OBJECT('id', 'nav_1', 'parentId', 'root', 'type', 'NavClassic', 'props', JSON_OBJECT('brandName', '{{business.name}}', 'logoUrl', '{{business.logo_url}}', 'ctaLabel', 'Đặt lịch: {{business.phone}}', 'backgroundColor', '#ffffff', 'textColor', '#1e293b', 'accentColor', '#db2777'), 'childrenIds', JSON_ARRAY()),
          'hero_1', JSON_OBJECT('id', 'hero_1', 'parentId', 'root', 'type', 'HeroBanner', 'props', JSON_OBJECT('title', 'Đánh Thức Vẻ Đẹp Tự Nhiên Tại {{business.name}}', 'subtitle', 'Liệu trình chăm sóc da, tóc & thảo mộc chuẩn quốc tế tại {{business.address}}.', 'backgroundImage', 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80', 'overlayOpacity', 50, 'ctaText', 'Đặt lịch hẹn chuyên viên', 'ctaColor', '#db2777', 'paddingY', 120), 'childrenIds', JSON_ARRAY()),
          'mosaic_1', JSON_OBJECT('id', 'mosaic_1', 'parentId', 'root', 'type', 'Mosaic5', 'props', JSON_OBJECT('heading', 'Không Gian Thư Giãn & Lookbook {{business.name}}', 'backgroundColor', '#fdf2f8', 'gap', 16, 'borderRadius', 20), 'childrenIds', JSON_ARRAY()),
          'footer_1', JSON_OBJECT('id', 'footer_1', 'parentId', 'root', 'type', 'FooterDefault', 'props', JSON_OBJECT('copyright', '© 2026 {{business.name}} Spa & Salon — {{business.address}} | {{business.phone}}', 'backgroundColor', '#1e1b4b'), 'childrenIds', JSON_ARRAY())
        )
      )
    )
  ),
  (
    'tpl-business-agency-modern',
    'Doanh nghiệp & Agency Hiện đại',
    'Bố cục chuẩn B2B Corporate & Creative Agency với tông màu xanh Navy công nghệ, trình bày giải pháp và dự án.',
    'business',
    'dark',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    TRUE,
    JSON_OBJECT('primaryColor', '#2563eb', 'fontFamily', 'Inter', 'themeMode', 'dark'),
    JSON_ARRAY(
      JSON_OBJECT(
        'name', 'Home',
        'slug', '/',
        'root_node_id', 'root',
        'nodes_json', JSON_OBJECT(
          'root', JSON_OBJECT('id', 'root', 'type', 'Container', 'props', JSON_OBJECT('backgroundColor', '#0f172a'), 'childrenIds', JSON_ARRAY('nav_1', 'hero_1', 'mosaic_1', 'footer_1')),
          'nav_1', JSON_OBJECT('id', 'nav_1', 'parentId', 'root', 'type', 'NavClassic', 'props', JSON_OBJECT('brandName', '{{business.name}}', 'logoUrl', '{{business.logo_url}}', 'ctaLabel', 'Tư vấn: {{business.phone}}', 'backgroundColor', '#0f172a', 'textColor', '#f8fafc', 'accentColor', '#2563eb'), 'childrenIds', JSON_ARRAY()),
          'hero_1', JSON_OBJECT('id', 'hero_1', 'parentId', 'root', 'type', 'HeroBanner', 'props', JSON_OBJECT('title', 'Kiến Tạo Chuyển Đổi Số & Tăng Trưởng Bền Vững Cùng {{business.name}}', 'subtitle', 'Đối tác chiến lược cung cấp giải pháp toàn diện — Trụ sở: {{business.address}}.', 'backgroundImage', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80', 'overlayOpacity', 68, 'ctaText', 'Nhận hồ sơ năng lực & Báo giá', 'ctaColor', '#2563eb', 'align', 'left', 'paddingY', 124), 'childrenIds', JSON_ARRAY()),
          'mosaic_1', JSON_OBJECT('id', 'mosaic_1', 'parentId', 'root', 'type', 'Mosaic5', 'props', JSON_OBJECT('heading', 'Môi Trường Làm Việc & Dự Án Tiêu Biểu {{business.name}}', 'backgroundColor', '#0f172a', 'gap', 16, 'borderRadius', 16), 'childrenIds', JSON_ARRAY()),
          'footer_1', JSON_OBJECT('id', 'footer_1', 'parentId', 'root', 'type', 'FooterMultiColumn', 'props', JSON_OBJECT('brandName', '{{business.name}}', 'address', '{{business.address}}', 'phone', '{{business.phone}}', 'backgroundColor', '#020617', 'accentColor', '#38bdf8'), 'childrenIds', JSON_ARRAY())
        )
      )
    )
  );
