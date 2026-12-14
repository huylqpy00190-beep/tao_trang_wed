import crypto from 'node:crypto';
import { pool, parseJsonColumn } from '../config/database.js';

/**
 * Controller quản lý Hồ sơ Doanh nghiệp (bảng `businesses`)
 */
export const businessController = {
  // GET /api/business
  async listBusinesses(_req, res, next) {
    try {
      const [rows] = await pool.query(
        'SELECT id, name, industry, email, phone, address, logo_url, created_at, updated_at FROM businesses ORDER BY created_at DESC'
      );
      return res.json({ success: true, data: rows });
    } catch (error) {
      return next(error);
    }
  },

  // GET /api/business/:id
  async getBusinessById(req, res, next) {
    try {
      const { id } = req.params;
      const [businesses] = await pool.query(
        'SELECT id, name, industry, email, phone, address, logo_url, created_at, updated_at FROM businesses WHERE id = ? LIMIT 1',
        [id]
      );

      if (businesses.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy hồ sơ doanh nghiệp với id "${id}".`,
        });
      }

      const [websites] = await pool.query(
        'SELECT id, business_id, subdomain, custom_domain, global_config, status, published_version, created_at, updated_at FROM websites WHERE business_id = ? ORDER BY created_at ASC',
        [id]
      );

      const formattedWebsites = websites.map((site) => ({
        ...site,
        global_config: parseJsonColumn(site.global_config, {}),
      }));

      return res.json({
        success: true,
        data: {
          ...businesses[0],
          websites: formattedWebsites,
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  // POST /api/business
  async createBusiness(req, res, next) {
    try {
      const {
        id = crypto.randomUUID(),
        name,
        industry = 'restaurant',
        email = null,
        phone = null,
        address = null,
        logo_url,
        logoUrl,
      } = req.body;

      if (!name || !String(name).trim()) {
        return res.status(400).json({
          success: false,
          message: 'Tên doanh nghiệp (name) là bắt buộc.',
        });
      }

      const resolvedLogo = logo_url !== undefined ? logo_url : logoUrl ?? null;

      await pool.query(
        `INSERT INTO businesses (id, name, industry, email, phone, address, logo_url)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, String(name).trim(), industry, email, phone, address, resolvedLogo]
      );

      const [rows] = await pool.query('SELECT * FROM businesses WHERE id = ? LIMIT 1', [id]);
      return res.status(201).json({ success: true, data: rows[0] });
    } catch (error) {
      return next(error);
    }
  },

  // PUT /api/business/:id
  async updateBusiness(req, res, next) {
    try {
      const { id } = req.params;
      const [existingRows] = await pool.query('SELECT * FROM businesses WHERE id = ? LIMIT 1', [id]);

      if (existingRows.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Không tìm thấy hồ sơ doanh nghiệp với id "${id}".`,
        });
      }

      const current = existingRows[0];
      const name = req.body.name !== undefined ? String(req.body.name).trim() : current.name;
      const industry = req.body.industry !== undefined ? req.body.industry : current.industry;
      const email = req.body.email !== undefined ? req.body.email : current.email;
      const phone = req.body.phone !== undefined ? req.body.phone : current.phone;
      const address = req.body.address !== undefined ? req.body.address : current.address;
      const logoUrlInput = req.body.logo_url !== undefined ? req.body.logo_url : req.body.logoUrl;
      const logo_url = logoUrlInput !== undefined ? logoUrlInput : current.logo_url;

      if (!name) {
        return res.status(400).json({
          success: false,
          message: 'Tên doanh nghiệp (name) không được để trống.',
        });
      }

      await pool.query(
        `UPDATE businesses
         SET name = ?, industry = ?, email = ?, phone = ?, address = ?, logo_url = ?
         WHERE id = ?`,
        [name, industry, email, phone, address, logo_url, id]
      );

      const [updatedRows] = await pool.query('SELECT * FROM businesses WHERE id = ? LIMIT 1', [id]);

      return res.json({
        success: true,
        message: 'Cập nhật hồ sơ doanh nghiệp thành công.',
        data: updatedRows[0],
      });
    } catch (error) {
      return next(error);
    }
  },
};
