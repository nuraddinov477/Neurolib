const crypto = require('crypto');

// Standart parol YO'Q: ADMIN_PASSWORD env o'rnatilmasa admin login o'chiq bo'ladi.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
if (!ADMIN_PASSWORD) {
  console.warn("[auth] ADMIN_PASSWORD o'rnatilmagan - admin login o'chirilgan.");
}

function checkAdminPassword(password) {
  if (!ADMIN_PASSWORD || typeof password !== 'string') return false;
  const a = Buffer.from(password);
  const b = Buffer.from(ADMIN_PASSWORD);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const ADMIN_TOKEN_TTL_MS = parseInt(process.env.ADMIN_TOKEN_TTL_MS || `${12 * 60 * 60 * 1000}`, 10);
const activeAdminTokens = new Map();

function cleanupExpiredTokens() {
  const now = Date.now();
  for (const [token, expiresAt] of activeAdminTokens.entries()) {
    if (expiresAt <= now) activeAdminTokens.delete(token);
  }
}

function extractAdminToken(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) return authHeader.slice(7).trim();
  return req.headers['x-admin-token'] || '';
}

function createAdminToken() {
  cleanupExpiredTokens();
  const token = crypto.randomBytes(32).toString('hex');
  activeAdminTokens.set(token, Date.now() + ADMIN_TOKEN_TTL_MS);
  return token;
}

function isValidAdminToken(token) {
  cleanupExpiredTokens();
  if (!token) return false;
  const expiresAt = activeAdminTokens.get(token);
  if (!expiresAt) return false;
  if (expiresAt <= Date.now()) {
    activeAdminTokens.delete(token);
    return false;
  }
  return true;
}

function requiresAdmin(req, res, next) {
  const token = extractAdminToken(req);
  if (!isValidAdminToken(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

module.exports = {
  checkAdminPassword,
  ADMIN_TOKEN_TTL_MS,
  createAdminToken,
  extractAdminToken,
  isValidAdminToken,
  requiresAdmin,
};
