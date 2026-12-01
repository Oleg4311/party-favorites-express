// Страницы перенаправляют гостя на вход, запросы из скриптов получают 401.
function requireAuth(req, res, next) {
  if (req.session?.user) return next();
  if (req.method === 'GET') return res.redirect('/signin');
  return res.status(401).json({ error: 'Нужна авторизация' });
}

module.exports = { requireAuth };
