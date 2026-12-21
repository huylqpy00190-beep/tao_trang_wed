const IGNORED_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0', 'backend', 'frontend']);
const TUNNEL_SUFFIXES = ['.trycloudflare.com', '.ngrok-free.app', '.ngrok.io', '.loca.lt'];

function isIgnoredOrTunnelHost(host, baseDomain) {
  if (!host || host === baseDomain || IGNORED_HOSTS.has(host)) return true;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
  return TUNNEL_SUFFIXES.some((suffix) => host.endsWith(suffix));
}

/**
 * Middleware nhận diện subdomain hoặc custom domain khi truy cập website xuất bản
 */
export function resolveTenant(req, _res, next) {
  const rawHost = (req.headers['x-tenant-host'] || req.headers.host || '').split(':')[0].toLowerCase();
  const baseDomain = (process.env.BASE_DOMAIN || 'webbuilder.local').toLowerCase();

  const tenant = { host: rawHost, subdomain: null, customDomain: null };

  if (rawHost && rawHost.endsWith(`.${baseDomain}`)) {
    const sub = rawHost.slice(0, -(baseDomain.length + 1));
    if (sub && sub !== (process.env.STUDIO_SUBDOMAIN || 'studio')) {
      tenant.subdomain = sub;
    }
  } else if (!isIgnoredOrTunnelHost(rawHost, baseDomain)) {
    tenant.customDomain = rawHost;
  }

  req.tenant = tenant;
  next();
}
