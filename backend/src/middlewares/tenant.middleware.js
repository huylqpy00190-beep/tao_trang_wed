/**
 * Middleware nhận diện subdomain hoặc custom domain khi truy cập website xuất bản
 */
export function resolveTenant(req, _res, next) {
  const rawHost = (req.headers['x-tenant-host'] || req.headers.host || '').split(':')[0];
  const baseDomain = process.env.BASE_DOMAIN || 'webbuilder.local';

  let tenant = { host: rawHost, subdomain: null, customDomain: null };

  if (rawHost && rawHost.endsWith(`.${baseDomain}`)) {
    const sub = rawHost.slice(0, -(baseDomain.length + 1));
    if (sub && sub !== (process.env.STUDIO_SUBDOMAIN || 'studio')) {
      tenant.subdomain = sub;
    }
  } else if (rawHost && rawHost !== 'localhost' && rawHost !== baseDomain) {
    tenant.customDomain = rawHost;
  }

  req.tenant = tenant;
  next();
}
